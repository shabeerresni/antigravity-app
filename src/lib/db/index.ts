// FILE: src/lib/db/index.ts
// PURPOSE: Creates and exports the Neon + Drizzle database connection.
// OWNER NOTE: This requires DATABASE_URL in .env.local. Get yours from https://neon.tech
//             Without it, any database call will gracefully fail (not crash the app).

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Lazy DB client — only connects when first called, not at module import time.
// This prevents build errors when DATABASE_URL is not yet configured.
let _db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (_db) return _db;

  const url = process.env.DATABASE_URL;
  if (!url || url === "postgresql://REPLACE_ME" || !url.startsWith("postgresql")) {
    throw new Error(
      "DATABASE_URL is not configured. Add your Neon connection string to .env.local.\n" +
        "Get it from: https://neon.tech → Your Project → Dashboard → Connection string\n" +
        "Then run: pnpm db:push"
    );
  }

  const sql = neon(url);
  _db = drizzle(sql, { schema });
  return _db;
}

// Proxy that lazily initializes the DB connection on first use
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    const instance = getDb();
    const value = (instance as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === "function" ? value.bind(instance) : value;
  },
});

export type Database = ReturnType<typeof drizzle>;
