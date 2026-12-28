import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { env } from "@/lib/env";
import * as schema from "./schema";

// Neon's HTTP driver: one stateless request per query, ideal for serverless.
// db.batch([...]) runs several statements in a single transaction.
export const db = drizzle({ client: neon(env.DATABASE_URL), schema });
export { schema };
