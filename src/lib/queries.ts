// Read queries shared by pages. Callers must have authorised the user first.
import "server-only";
import { asc, desc, eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";

export type OrderWithItems = schema.Order & { items: Pick<schema.OrderItem, "name" | "qty" | "unitPricePaise">[] };

async function attachItems<T extends schema.Order>(orders: T[]): Promise<(T & OrderWithItems)[]> {
  if (orders.length === 0) return [];
  const items = await db
    .select({
      orderId: schema.orderItems.orderId,
      name: schema.orderItems.name,
      qty: schema.orderItems.qty,
      unitPricePaise: schema.orderItems.unitPricePaise,
    })
    .from(schema.orderItems)
    .where(inArray(schema.orderItems.orderId, orders.map((o) => o.id)))
    .orderBy(asc(schema.orderItems.id));
  const byOrder = Map.groupBy(items, (i) => i.orderId);
  return orders.map((o) => ({
    ...o,
    items: (byOrder.get(o.id) ?? []).map(({ orderId: _o, ...i }) => i),
  }));
}

export async function getMenu({ includeUnavailable = false } = {}) {
  const rows = await db
    .select()
    .from(schema.menuItems)
    .orderBy(asc(schema.menuItems.category), asc(schema.menuItems.name));
  return includeUnavailable ? rows : rows.filter((r) => r.available);
}

export async function getOrdersForUser(userId: string) {
  const orders = await db
    .select()
    .from(schema.orders)
    .where(eq(schema.orders.userId, userId))
    .orderBy(desc(schema.orders.createdAt))
    .limit(100);
  return attachItems(orders);
}

export async function getAllOrders(limit = 200) {
  const orders = await db
    .select({
      id: schema.orders.id,
      userId: schema.orders.userId,
      totalQty: schema.orders.totalQty,
      totalPaise: schema.orders.totalPaise,
      createdAt: schema.orders.createdAt,
      customerName: schema.users.name,
      customerEmail: schema.users.email,
      customerIsDemo: schema.users.isDemo,
    })
    .from(schema.orders)
    .innerJoin(schema.users, eq(schema.users.id, schema.orders.userId))
    .orderBy(desc(schema.orders.createdAt))
    .limit(limit);
  return attachItems(orders);
}
