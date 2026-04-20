// FILE: src/app/api/sessions/[id]/route.ts
// PURPOSE: Returns full session data including AI response, for viewing past War Room results.
//          Also handles sharing — POST generates a public share link.
// OWNER NOTE: Auth required. Only the session's owner can view/share it.

import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { getSessionById, makeSessionPublic } from "@/lib/db/queries/sessions";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/sessions/[id] — fetch full session
export async function GET(_request: Request, { params }: RouteParams) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const { id } = await params;
  try {
    const session = await getSessionById(id, userId);
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }
    return NextResponse.json({ session });
  } catch {
    return NextResponse.json({ error: "Failed to fetch session" }, { status: 500 });
  }
}

// POST /api/sessions/[id]/share — generate a public share link
export async function POST(_request: Request, { params }: RouteParams) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const { id } = await params;
  try {
    const session = await getSessionById(id, userId);
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    // Use existing slug or generate a new one
    const slug = session.publicSlug ?? nanoid(10);
    if (!session.publicSlug) {
      await makeSessionPublic(id, slug);
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.shabeer.online";
    return NextResponse.json({
      url: `${appUrl}/share/${slug}`,
      slug,
    });
  } catch {
    return NextResponse.json({ error: "Failed to generate share link" }, { status: 500 });
  }
}
