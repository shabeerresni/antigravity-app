// FILE: src/lib/db/queries/sessions.ts
// PURPOSE: All database queries for War Room deal sessions.
// OWNER NOTE: Every War Room interaction creates a deal session. These are stored
//             so users can review their history and share strategies with their team.

import { desc, eq } from "drizzle-orm";
import { db } from "../index";
import { dealSessions, type DealSession, type NewDealSession } from "../schema";

// Create a new deal session (called after Claude finishes streaming)
export async function createSession(data: NewDealSession): Promise<DealSession> {
  const [session] = await db.insert(dealSessions).values(data).returning();
  return session;
}

// Get a session by ID — only returns if it belongs to the requesting user
export async function getSessionById(
  id: string,
  userId?: string
): Promise<DealSession | null> {
  const [session] = await db
    .select()
    .from(dealSessions)
    .where(eq(dealSessions.id, id))
    .limit(1);

  if (!session) return null;
  // If userId is provided, ensure ownership
  if (userId && session.userId !== userId) return null;

  return session;
}

// Get a session by public slug (for shared links — no auth required)
export async function getSessionBySlug(slug: string): Promise<DealSession | null> {
  const [session] = await db
    .select()
    .from(dealSessions)
    .where(eq(dealSessions.publicSlug, slug))
    .limit(1);
  return session ?? null;
}

// Get a user's recent sessions for the history panel
// Returns lightweight records (no aiResponse to keep response size small)
export async function getUserSessions(
  userId: string,
  limit = 20
): Promise<Omit<DealSession, "aiResponse">[]> {
  return db
    .select({
      id: dealSessions.id,
      userId: dealSessions.userId,
      dealName: dealSessions.dealName,
      industry: dealSessions.industry,
      platform: dealSessions.platform,
      dealSize: dealSessions.dealSize,
      dealStage: dealSessions.dealStage,
      challenge: dealSessions.challenge,
      competitor: dealSessions.competitor,
      champion: dealSessions.champion,
      isPublic: dealSessions.isPublic,
      publicSlug: dealSessions.publicSlug,
      createdAt: dealSessions.createdAt,
    })
    .from(dealSessions)
    .where(eq(dealSessions.userId, userId))
    .orderBy(desc(dealSessions.createdAt))
    .limit(limit);
}

// Save the AI response to a session (called after streaming completes)
export async function updateSessionResponse(
  id: string,
  aiResponse: string
): Promise<void> {
  await db
    .update(dealSessions)
    .set({ aiResponse })
    .where(eq(dealSessions.id, id));
}

// Generate and save a public slug for sharing
export async function makeSessionPublic(
  id: string,
  slug: string
): Promise<DealSession | null> {
  const [session] = await db
    .update(dealSessions)
    .set({ isPublic: true, publicSlug: slug })
    .where(eq(dealSessions.id, id))
    .returning();
  return session ?? null;
}
