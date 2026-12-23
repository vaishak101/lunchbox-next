import { timingSafeEqual } from "node:crypto";
import { db } from "@/db";
import { resetDemoData } from "@/db/reset";
import { env } from "@/lib/env";

// Called daily by Vercel Cron (see vercel.json) with "Authorization: Bearer $CRON_SECRET".
export async function GET(req: Request) {
  if (!env.CRON_SECRET) return new Response("Cron not configured", { status: 503 });

  const expected = Buffer.from(`Bearer ${env.CRON_SECRET}`);
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const counts = await resetDemoData(db);
  return Response.json({ ok: true, counts, at: new Date().toISOString() });
}
