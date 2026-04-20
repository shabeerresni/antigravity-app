// FILE: drizzle.config.ts
// PURPOSE: Configuration for Drizzle Kit — used for database migrations and schema push.
// OWNER NOTE: ACTION REQUIRED: Add DATABASE_URL to .env.local, then run: pnpm db:push
//             Get your Neon connection string from: https://neon.tech

import type { Config } from "drizzle-kit";

export default {
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
} satisfies Config;
