// FILE: src/app/api/waitlist/route.ts
// PURPOSE: Captures email addresses for Phase 2 module waitlists and sends
//          a confirmation email via Resend.
// OWNER NOTE: Requires RESEND_API_KEY in .env.local for emails to send.
//             Without it, emails won't go out but entries are still saved to DB.

import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { waitlist } from "@/lib/db/schema";
import { Resend } from "resend";

const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  source: z.enum(["vault", "live", "advisory", "gravity-score"]),
});

const moduleNames: Record<string, string> = {
  vault: "Playbook Vault",
  live: "Shabeer Live",
  advisory: "Advisory Match",
  "gravity-score": "Gravity Score",
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid data", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { email, source } = parsed.data;
  const moduleName = moduleNames[source] ?? source;

  // Save to database
  try {
    await db.insert(waitlist).values({ email, source });
  } catch (dbErr) {
    // Check for duplicate email per source (not a hard error — just return success)
    if (dbErr instanceof Error && dbErr.message.includes("unique")) {
      return NextResponse.json({
        success: true,
        message: "You're already on the list!",
      });
    }

    // DB not configured — still send email if possible
    console.warn("DB insert failed (database may not be configured yet):", dbErr);
  }

  // Send confirmation email via Resend
  if (
    process.env.RESEND_API_KEY &&
    process.env.RESEND_API_KEY !== "re_REPLACE_ME"
  ) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL ?? "noreply@shabeer.online",
        to: email,
        subject: `You're on the list — ${moduleName} by AntiGravity`,
        html: `
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; background: #0a1628; color: #fff; padding: 40px 32px; border-radius: 16px; max-width: 500px; margin: 0 auto;">
            <h1 style="font-size: 1.5rem; color: #c9a84c; margin: 0 0 8px;">You're on the list! 🎯</h1>
            <p style="color: rgba(255,255,255,0.7); margin: 0 0 16px;">
              We'll notify you the moment <strong style="color: #fff;">${moduleName}</strong> launches.
            </p>
            <p style="color: rgba(255,255,255,0.5); font-size: 0.875rem; margin: 0 0 24px;">
              In the meantime, try the <strong>Deal War Room</strong> — it's live now and free to use.
            </p>
            <a href="https://app.shabeer.online/war-room" 
               style="display: inline-block; background: #c9a84c; color: #0a1628; font-weight: 600; padding: 12px 28px; border-radius: 999px; text-decoration: none; font-size: 0.9rem;">
              Try Deal War Room →
            </a>
            <p style="color: rgba(255,255,255,0.3); font-size: 0.75rem; margin: 24px 0 0;">
              — Shabeer Mohamed K · AntiGravity
            </p>
          </div>
        `,
      });
    } catch (emailErr) {
      // Email failure is non-fatal — don't block the response
      console.error("Resend email failed:", emailErr);
    }
  }

  return NextResponse.json({
    success: true,
    message: `You're on the ${moduleName} waitlist! We'll notify you when it launches.`,
  });
}
