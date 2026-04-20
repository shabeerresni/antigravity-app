// FILE: src/lib/db/queries/users.ts
// PURPOSE: All database queries related to the users table.
// OWNER NOTE: These functions are called by the Clerk webhook and War Room API.
//             They handle creating users on signup and fetching plan/usage data.

import { eq } from "drizzle-orm";
import { db } from "../index";
import { users, type NewUser, type User } from "../schema";

// Create a new user — called by the Clerk webhook when someone signs up
export async function createUser(data: NewUser): Promise<User> {
  const [user] = await db.insert(users).values(data).returning();
  return user;
}

// Get a user by their Clerk ID
export async function getUserById(clerkId: string): Promise<User | null> {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, clerkId))
    .limit(1);
  return user ?? null;
}

// Get a user by email
export async function getUserByEmail(email: string): Promise<User | null> {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return user ?? null;
}

// Update a user's plan (free → pro, etc.)
export async function updateUserPlan(
  clerkId: string,
  plan: "free" | "pro" | "advisory"
): Promise<User | null> {
  const [user] = await db
    .update(users)
    .set({ plan })
    .where(eq(users.id, clerkId))
    .returning();
  return user ?? null;
}

// Increment the user's monthly query count — called before each War Room query
export async function incrementQueryCount(clerkId: string): Promise<void> {
  await db
    .update(users)
    .set({
      monthlyQueryCount: db.$count(users) as unknown as number, // raw increment handled below
    })
    .where(eq(users.id, clerkId));
  
  // Use a raw increment via SQL expression
  await db.execute(
    `UPDATE users SET monthly_query_count = monthly_query_count + 1 WHERE id = '${clerkId}'`
  );
}

// Reset monthly query count — called at the start of each month
export async function resetMonthlyCount(clerkId: string): Promise<void> {
  await db
    .update(users)
    .set({ monthlyQueryCount: 0, lastResetDate: new Date() })
    .where(eq(users.id, clerkId));
}

// Check if a free user has remaining queries this month.
// Returns true if the user can make a query, false if limit reached.
export async function checkAndResetMonthlyLimit(
  clerkId: string
): Promise<{ canQuery: boolean; remaining: number; user: User | null }> {
  const user = await getUserById(clerkId);
  if (!user) return { canQuery: false, remaining: 0, user: null };

  // Pro/advisory users always have access
  if (user.plan !== "free") {
    return { canQuery: true, remaining: Infinity, user };
  }

  const limit = Number(process.env.FREE_TIER_MONTHLY_LIMIT ?? "3");
  const now = new Date();
  const lastReset = user.lastResetDate ? new Date(user.lastResetDate) : new Date(0);

  // Reset count if it's a new month
  const isNewMonth =
    now.getMonth() !== lastReset.getMonth() ||
    now.getFullYear() !== lastReset.getFullYear();

  if (isNewMonth) {
    await resetMonthlyCount(clerkId);
    return { canQuery: true, remaining: limit - 1, user: { ...user, monthlyQueryCount: 0 } };
  }

  const remaining = limit - user.monthlyQueryCount;
  return {
    canQuery: remaining > 0,
    remaining: Math.max(0, remaining),
    user,
  };
}

// Upsert user — creates if not exists, updates if exists (used by Clerk webhook)
export async function upsertUser(data: NewUser): Promise<User> {
  const [user] = await db
    .insert(users)
    .values(data)
    .onConflictDoUpdate({
      target: users.id,
      set: {
        email: data.email,
        fullName: data.fullName,
      },
    })
    .returning();
  return user;
}
