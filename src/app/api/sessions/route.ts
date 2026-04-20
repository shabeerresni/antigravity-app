// FILE: src/app/api/sessions/route.ts
// PURPOSE: Returns the authenticated user's deal session history.
// OWNER NOTE: Authentication is required. Unauthenticated requests return 401.

import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getUserSessions } from "@/lib/db/queries/sessions";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  try {
    const sessions = await getUserSessions(userId, 20);
    return NextResponse.json({ sessions });
  } catch (err) {
    console.error("Failed to fetch sessions:", err);
    return NextResponse.json(
      { error: "Failed to fetch sessions. Database may not be configured yet." },
      { status: 500 }
    );
  }
}
