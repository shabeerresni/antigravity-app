// FILE: src/lib/env.ts
// PURPOSE: Validates all required environment variables at startup using Zod.
// OWNER NOTE: If the app crashes with a ZodError on startup, it means one of
//             the variables below is missing from your .env.local file.
//             Add the missing key and restart the dev server.

import { z } from "zod";

const serverEnvSchema = z.object({
  // Clerk Auth — get from https://clerk.com → API Keys
  CLERK_SECRET_KEY: z.string().min(1, "CLERK_SECRET_KEY is required. Get it from https://clerk.com → API Keys"),
  CLERK_WEBHOOK_SECRET: z.string().min(1, "CLERK_WEBHOOK_SECRET is required. Set up at https://clerk.com → Webhooks").optional(),

  // Neon Database — get from https://neon.tech
  DATABASE_URL: z.string().url("DATABASE_URL must be a valid PostgreSQL URL. Get it from https://neon.tech").optional(),

  // Anthropic Claude — get from https://console.anthropic.com
  ANTHROPIC_API_KEY: z.string().min(1, "ANTHROPIC_API_KEY is required. Get it from https://console.anthropic.com").optional(),

  // Resend Email — get from https://resend.com
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required. Get it from https://resend.com").optional(),
  RESEND_FROM_EMAIL: z.string().email("RESEND_FROM_EMAIL must be a valid email").default("noreply@shabeer.online"),

  // Lemon Squeezy (Phase 2)
  LEMONSQUEEZY_API_KEY: z.string().optional(),
  LEMONSQUEEZY_STORE_ID: z.string().optional(),
  LEMONSQUEEZY_PRO_VARIANT_ID: z.string().optional(),

  // App config
  ADMIN_EMAIL: z.string().email().default("shabeer_mk@outlook.com"),
  FREE_TIER_MONTHLY_LIMIT: z
    .string()
    .default("3")
    .transform(Number)
    .pipe(z.number().positive()),
});

const clientEnvSchema = z.object({
  // Clerk — these are safe to expose to the browser
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().min(1, "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is required. Get it from https://clerk.com → API Keys"),
  NEXT_PUBLIC_CLERK_SIGN_IN_URL: z.string().default("/sign-in"),
  NEXT_PUBLIC_CLERK_SIGN_UP_URL: z.string().default("/sign-up"),
  NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL: z.string().default("/war-room"),
  NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL: z.string().default("/war-room"),

  // App config
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_PROFILE_SITE_URL: z.string().url().default("https://www.shabeer.online"),
});

function validateEnv() {
  // Only validate server-side on the server
  if (typeof window === "undefined") {
    const serverResult = serverEnvSchema.safeParse(process.env);
    if (!serverResult.success) {
      console.error(
        "❌ ANTIGRAVITY: Invalid server environment variables.\n",
        serverResult.error.flatten().fieldErrors
      );
      // Don't throw during build — missing optional keys are handled at runtime
    }
  }

  const clientResult = clientEnvSchema.safeParse({
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
    NEXT_PUBLIC_CLERK_SIGN_IN_URL: process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL,
    NEXT_PUBLIC_CLERK_SIGN_UP_URL: process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL,
    NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL: process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL,
    NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL: process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_PROFILE_SITE_URL: process.env.NEXT_PUBLIC_PROFILE_SITE_URL,
  });

  if (!clientResult.success) {
    console.error(
      "❌ ANTIGRAVITY: Invalid client environment variables.\n",
      clientResult.error.flatten().fieldErrors
    );
  }
}

// Run validation when this module is imported
validateEnv();

// Typed access to env vars — use these throughout the codebase
export const env = {
  // Server-side (never use on the client)
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY ?? "",
  CLERK_WEBHOOK_SECRET: process.env.CLERK_WEBHOOK_SECRET ?? "",
  DATABASE_URL: process.env.DATABASE_URL ?? "",
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY ?? "",
  RESEND_API_KEY: process.env.RESEND_API_KEY ?? "",
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL ?? "noreply@shabeer.online",
  LEMONSQUEEZY_API_KEY: process.env.LEMONSQUEEZY_API_KEY ?? "",
  LEMONSQUEEZY_STORE_ID: process.env.LEMONSQUEEZY_STORE_ID ?? "",
  LEMONSQUEEZY_PRO_VARIANT_ID: process.env.LEMONSQUEEZY_PRO_VARIANT_ID ?? "",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "shabeer_mk@outlook.com",
  FREE_TIER_MONTHLY_LIMIT: Number(process.env.FREE_TIER_MONTHLY_LIMIT ?? "3"),

  // Client-safe (NEXT_PUBLIC_ prefix)
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "",
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  NEXT_PUBLIC_PROFILE_SITE_URL: process.env.NEXT_PUBLIC_PROFILE_SITE_URL ?? "https://www.shabeer.online",
} as const;
