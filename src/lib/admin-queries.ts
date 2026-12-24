import "server-only";
import { and, count, desc, eq, gte, lt, sql, sum } from "drizzle-orm";
import { db, schema } from "@/db";
import { attachItems } from "./queries";

// Months are reported in India time (UTC+05:30), the restaurant's timezone.
const IST_OFFSET_MS = 5.5 * 3_600_000;

export type MonthKey = `${number}-${string}`; // "2026-12"

export function monthRange(key: MonthKey) {
  const [y, m] = key.split("-").map(Number) as [number, number];
  const start = new Date(Date.UTC(y, m - 1, 1) - IST_OFFSET_MS);
  const end = new Date(Date.UTC(y, m, 1) - IST_OFFSET_MS);
  return { start, end };
}

export function recentMonths(n = 6, now = new Date()): { key: MonthKey; label: string }[] {
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  const fmt = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth() - i, 1));
    return {
      key: `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}` as MonthKey,
      label: fmt.format(d),
    };
  });
}

export function previousMonth(key: MonthKey): MonthKey {
  const [y, m] = key.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(y, m - 2, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}` as MonthKey;
}

const inRange = (start: Date, end: Date) => and(gte(schema.orders.createdAt, start), lt(schema.orders.createdAt, end));

export async function monthStats(key: MonthKey) {
  const { start, end } = monthRange(key);
  const [row] = await db
    .select({ orders: count(), revenue: sum(schema.orders.totalPaise).mapWith(Number) })
    .from(schema.orders)
    .where(inRange(start, end));
  const orders = row?.orders ?? 0;
  const revenue = row?.revenue ?? 0;
  return { orders, revenue, avg: orders ? Math.round(revenue / orders) : 0 };
}

/** Top dishes by quantity (the original "trending" endpoint, which never worked). */
export async function trendingDishes(key: MonthKey, limit = 8) {
  const { start, end } = monthRange(key);
  const qty = sql<number>`sum(${schema.orderItems.qty})`.mapWith(Number);
  return db
    .select({
      name: schema.orderItems.name,
      qty,
      revenue: sql<number>`sum(${schema.orderItems.qty} * ${schema.orderItems.unitPricePaise})`.mapWith(Number),
    })
    .from(schema.orderItems)
    .innerJoin(schema.orders, eq(schema.orders.id, schema.orderItems.orderId))
    .where(inRange(start, end))
    .groupBy(schema.orderItems.name)
    .orderBy(desc(qty), schema.orderItems.name)
    .limit(limit);
}

export async function ordersInMonth(key: MonthKey) {
  const { start, end } = monthRange(key);
  const rows = await db
    .select({
      id: schema.orders.id,
      totalQty: schema.orders.totalQty,
      totalPaise: schema.orders.totalPaise,
      createdAt: schema.orders.createdAt,
      customerName: schema.users.name,
      customerEmail: schema.users.email,
      customerIsDemo: schema.users.isDemo,
    })
    .from(schema.orders)
    .innerJoin(schema.users, eq(schema.users.id, schema.orders.userId))
    .where(inRange(start, end))
    .orderBy(desc(schema.orders.createdAt))
    .limit(200);
  return attachItems(rows);
}

export async function customers() {
  const orderCount = sql<number>`count(${schema.orders.id})`.mapWith(Number);
  return db
    .select({
      id: schema.users.id,
      name: schema.users.name,
      email: schema.users.email,
      phone: schema.users.phone,
      address: schema.users.address,
      role: schema.users.role,
      active: schema.users.active,
      isDemo: schema.users.isDemo,
      createdAt: schema.users.createdAt,
      orders: orderCount,
    })
    .from(schema.users)
    .leftJoin(schema.orders, eq(schema.orders.userId, schema.users.id))
    .groupBy(schema.users.id)
    .orderBy(desc(schema.users.role), desc(schema.users.createdAt));
}

export async function messages() {
  return db.select().from(schema.contactMessages).orderBy(desc(schema.contactMessages.createdAt)).limit(200);
}
