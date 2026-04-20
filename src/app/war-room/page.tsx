// FILE: src/app/war-room/page.tsx
// PURPOSE: The Deal War Room — the core product. Users describe their deal and
//          receive a real-time AI strategy based on 30 years of enterprise sales expertise.
// OWNER NOTE: This requires ANTHROPIC_API_KEY in .env.local. Without it, the strategy
//             generator won't work. Get your key from https://console.anthropic.com

import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getUserById } from "@/lib/db/queries/users";
import { getUserSessions } from "@/lib/db/queries/sessions";
import { WarRoomClient } from "./war-room-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deal War Room",
  description:
    "Describe your stuck deal. Get a battle-tested strategy from 30 years of Oracle and IBM enterprise sales expertise.",
};

export default async function WarRoomPage() {
  const { userId } = await auth();

  // If not signed in, show the preview/gate (handled in client component below)
  if (!userId) {
    redirect("/sign-in?redirect_url=/war-room");
  }

  const clerkUser = await currentUser();

  // Try to get user from DB — if not found, it'll be created on first query
  let dbUser = null;
  try {
    dbUser = await getUserById(userId);
  } catch {
    // DB not configured yet — that's okay, app still works
  }

  // Get recent sessions
  let recentSessions: Awaited<ReturnType<typeof getUserSessions>> = [];
  try {
    recentSessions = await getUserSessions(userId, 5);
  } catch {
    // DB not configured yet
  }

  const monthlyCount = dbUser?.monthlyQueryCount ?? 0;
  const limit = Number(process.env.FREE_TIER_MONTHLY_LIMIT ?? 3);
  const plan = dbUser?.plan ?? "free";
  const remaining = plan === "free" ? Math.max(0, limit - monthlyCount) : Infinity;

  return (
    <WarRoomClient
      userId={userId}
      userName={clerkUser?.firstName ?? ""}
      plan={plan as "free" | "pro" | "advisory"}
      remaining={remaining}
      limit={limit}
      recentSessions={recentSessions}
    />
  );
}
