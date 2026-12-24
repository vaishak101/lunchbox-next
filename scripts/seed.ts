// Usage: pnpm seed   (reads DATABASE_URL from .env.local)
// Wipes ALL data and restores the demo dataset.
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { resetDemoData } from "../src/db/reset.ts";
import * as schema from "../src/db/schema.ts";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Copy .env.example to .env.local first.");
  process.exit(1);
}

const db = drizzle({ client: neon(url), schema });
const counts = await resetDemoData(db);
console.log("Seeded demo data:", counts);
