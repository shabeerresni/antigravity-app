// FILE: src/lib/db/schema.ts
// PURPOSE: Defines all database tables using Drizzle ORM. This is the single source
//          of truth for the AntiGravity database structure.
// OWNER NOTE: After adding DATABASE_URL to .env.local, run: pnpm db:push
//             This creates all these tables in your Neon database.

import {
  boolean,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

// ─── USERS ──────────────────────────────────────────────────────────────────
// Mirrors Clerk users into the database for app-level data storage.
// Populated automatically via the /api/webhooks/clerk endpoint when a user signs up.
export const users = pgTable("users", {
  id: text("id").primaryKey(),                             // Clerk user ID (e.g. user_2abc...)
  email: text("email").unique().notNull(),
  fullName: text("full_name"),
  plan: text("plan").default("free").notNull(),            // 'free' | 'pro' | 'advisory'
  monthlyQueryCount: integer("monthly_query_count").default(0).notNull(),
  lastResetDate: timestamp("last_reset_date").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── DEAL SESSIONS ──────────────────────────────────────────────────────────
// Every War Room query creates one row here. The AI response is stored in aiResponse.
// Public sharing uses the publicSlug field — only set when user clicks "Share".
export const dealSessions = pgTable("deal_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").references(() => users.id),
  dealName: text("deal_name"),
  industry: text("industry").notNull(),
  platform: text("platform").notNull(),
  dealSize: text("deal_size").notNull(),
  dealStage: text("deal_stage").notNull(),
  challenge: text("challenge").notNull(),
  competitor: text("competitor"),
  champion: text("champion"),
  aiResponse: text("ai_response"),
  isPublic: boolean("is_public").default(false),
  publicSlug: text("public_slug").unique(),                // Short URL slug for sharing
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── WAITLIST ───────────────────────────────────────────────────────────────
// Captures email signups for Phase 2 modules (Vault, Live, Advisory, Gravity Score).
// The source field tells us which module they signed up for.
export const waitlist = pgTable("waitlist", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull(),
  source: text("source").notNull(),                        // 'vault'|'live'|'advisory'|'gravity-score'
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── PLAYBOOKS ──────────────────────────────────────────────────────────────
// Phase 2: Downloadable frameworks and deal templates.
// Toggle isPublished to make a playbook visible in the Vault.
// ACTION (Phase 2): Upload PDF files to Cloudflare R2 and store URLs here.
export const playbooks = pgTable("playbooks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  priceUsd: numeric("price_usd", { precision: 10, scale: 2 }),
  fileUrl: text("file_url"),
  previewUrl: text("preview_url"),
  isPublished: boolean("is_published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Type exports — use these in your application code instead of raw table types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type DealSession = typeof dealSessions.$inferSelect;
export type NewDealSession = typeof dealSessions.$inferInsert;
export type WaitlistEntry = typeof waitlist.$inferSelect;
export type NewWaitlistEntry = typeof waitlist.$inferInsert;
export type Playbook = typeof playbooks.$inferSelect;
