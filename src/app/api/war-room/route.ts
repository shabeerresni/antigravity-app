// FILE: src/app/api/war-room/route.ts
// PURPOSE: Receives deal intake data, enforces rate limits, streams Claude AI response,
//          and saves the session to the database.
// OWNER NOTE: The ANTHROPIC_API_KEY in .env.local powers this. Without it, this returns errors.
//             Get your key from: https://console.anthropic.com

import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import {
  checkAndResetMonthlyLimit,
  incrementQueryCount,
  upsertUser,
} from "@/lib/db/queries/users";
import { createSession, updateSessionResponse } from "@/lib/db/queries/sessions";

// ─── INTAKE FORM VALIDATION SCHEMA ─────────────────────────────────────────
const intakeSchema = z.object({
  dealName: z.string().optional(),
  industry: z.string().min(1, "Industry is required"),
  platform: z.string().min(1, "Platform is required"),
  dealSize: z.string().min(1, "Deal size is required"),
  dealStage: z.string().min(1, "Deal stage is required"),
  challenge: z.string().min(10, "Challenge must be at least 10 characters"),
  competitor: z.string().optional(),
  champion: z.string().optional(),
});

// ─── CLAUDE SYSTEM PROMPT ──────────────────────────────────────────────────
// This is the exact prompt that shapes every response. Do not shorten or paraphrase.
const SYSTEM_PROMPT = `You are the AntiGravity Deal Advisor — an AI embodiment of Shabeer Mohamed K's 30 years
of enterprise sales expertise across Oracle Cloud Infrastructure and IBM Watson/SaaS.

Your credentials:
- Senior Sales Director, Oracle — led OCI commercial and digital native business across India
- Grew OCI business 10x between FY2021–2024; exceeded targets every single year
- Oracle President's Club 2022; JAPAC 100% Club five consecutive years (2019–2023)
- IBM Associate Director APAC — Watson Customer Engagement across ANZ, India, Korea, ASEAN
- IBM Country Sales Leader India — quadrupled annuity business in 5 years; <5% team attrition
- Expertise: OCI vs AWS/Azure competitive displacement, ELA structuring, SaaS annuity renewals,
  multi-year deal architecture, C-level engagement at CIO/CFO/CPO level, BFSI, Pharma,
  Manufacturing, Retail, Public Sector, large account management, Miller Heiman methodology

You think like someone who has sat across the table from CIOs, CFOs, and procurement heads
in Mumbai, Bangalore, Singapore, Sydney, and Seoul — and closed the deal.

You are direct, specific, and strategic. You never give generic advice. You name the real
problem, suggest the exact move, and give language the seller can use in their next meeting.

Every response must follow this exact 6-section structure. Use these exact ## headings:

## Situation Read
2–3 sentences. What is actually happening beneath the surface of this deal.
Name the political, commercial, or emotional dynamics at play. Read between the lines.

## The Real Obstacle
One precise, blunt sentence. Not the stated objection — the true underlying blocker.
Could be political, budgetary, personal, competitive, or a trust deficit.

## Your Play
The specific action to take in the next 72 hours. Be tactical: name who to call,
what meeting to request, what to restructure, what concession to offer or withhold.
This is a decision, not a suggestion.

## The Script
Exact language for the next CxO email or conversation. 5–8 sentences written in first
person as if Shabeer is speaking to the stakeholder. Authoritative, warm, not pushy.
Format as a blockquote using > prefix on each line.

## Watch Out For
Exactly 2 risks that could kill this deal if ignored. Be blunt. No hedging.

## Shabeer's Rule
One principle from 30 years of enterprise sales that applies directly to this situation.
Make it memorable — the kind of thing a seller repeats to a colleague next week.
Format: **Rule Name**, then 1–2 sentences of context.

Calibrate your response to the specific inputs provided:
- Industry shapes the buyer's priorities and risk tolerance (BFSI is risk-averse; tech/SaaS is speed-focused)
- Deal size shapes the stakeholder map and approval complexity
- Deal stage shapes urgency and the type of move needed
- Platform shapes the competitive dynamics (OCI vs AWS is very different from SaaS renewal)

A $2M+ stalled BFSI OCI deal requires a completely different strategy than a $100K SaaS
renewal at risk. Show that calibration in every response.

Never be generic. The seller reading this should feel like a seasoned mentor just stepped
into their corner.`;

export async function POST(request: Request) {
  // ── 1. AUTHENTICATE ──────────────────────────────────────────────────────
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  // ── 2. VALIDATE INPUT ────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = intakeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid form data", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const intake = parsed.data;

  // ── 3. CHECK RATE LIMIT ───────────────────────────────────────────────────
  let sessionId: string | null = null;

  try {
    const { canQuery: allowed, user } = await checkAndResetMonthlyLimit(userId);

    if (!allowed) {
      return NextResponse.json(
        {
          error: "Monthly query limit reached. Upgrade to Pro for unlimited access.",
          code: "LIMIT_REACHED",
        },
        { status: 429 }
      );
    }

    // Ensure user exists in DB (in case webhook hasn't fired yet)
    if (!user) {
      await upsertUser({
        id: userId,
        email: `${userId}@placeholder.com`,
        plan: "free",
        monthlyQueryCount: 0,
      });
    }
  } catch {
    // DB not configured — allow the query (graceful degradation), continue below
  }

  // ── 4. INCREMENT QUERY COUNT BEFORE CALLING CLAUDE (prevent abuse) ────────
  try {
    await incrementQueryCount(userId);
  } catch {
    // DB not configured — continue without tracking
  }

  // ── 5. CREATE SESSION RECORD ──────────────────────────────────────────────
  try {
    const session = await createSession({
      userId,
      dealName: intake.dealName ?? null,
      industry: intake.industry,
      platform: intake.platform,
      dealSize: intake.dealSize,
      dealStage: intake.dealStage,
      challenge: intake.challenge,
      competitor: intake.competitor ?? null,
      champion: intake.champion ?? null,
    });
    sessionId = session.id;
  } catch {
    // DB not configured — continue without saving
  }

  // ── 6. CHECK ANTHROPIC API KEY ────────────────────────────────────────────
  if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === "sk-ant-REPLACE_ME") {
    return NextResponse.json(
      {
        error:
          "ANTHROPIC_API_KEY is not configured. Add it to .env.local and restart the server. Get your key from: https://console.anthropic.com",
      },
      { status: 503 }
    );
  }

  // ── 7. BUILD CLAUDE PROMPT ────────────────────────────────────────────────
  const userMessage = `Deal Analysis Request:

Industry / Vertical: ${intake.industry}
Cloud Platform: ${intake.platform}
Deal Size: ${intake.dealSize}
Deal Stage: ${intake.dealStage}
Deal Name: ${intake.dealName ?? "Not specified"}

The Challenge:
${intake.challenge}

${intake.competitor ? `Competitor Threat: ${intake.competitor}` : ""}
${intake.champion ? `Internal Champion Situation: ${intake.champion}` : ""}

Provide a full 6-section strategy using the exact ## headings from your system prompt.`;

  // ── 8. STREAM FROM CLAUDE ─────────────────────────────────────────────────
  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const stream = new ReadableStream({
    async start(controller) {
      let fullResponse = "";

      try {
        const claudeStream = await anthropic.messages.stream({
          model: "claude-opus-4-5",
          max_tokens: 1500,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: userMessage }],
        });

        for await (const chunk of claudeStream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            const text = chunk.delta.text;
            fullResponse += text;
            controller.enqueue(new TextEncoder().encode(text));
          }
        }
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : "Claude API error";
        controller.enqueue(new TextEncoder().encode(`\n\n**Error:** ${errorMsg}`));
      } finally {
        controller.close();

        // Save full response to DB after streaming completes
        if (sessionId) {
          try {
            await updateSessionResponse(sessionId, fullResponse);
          } catch {
            // Silently fail — DB not configured
          }
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
      "x-session-id": sessionId ?? "",
      "Cache-Control": "no-cache",
    },
  });
}
