"use server";

import { randomUUID } from "node:crypto";
import { and, eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/auth/dal";
import { formatPrice } from "@/lib/format";
import { rateLimit } from "@/lib/rate-limit";
import { orderSchema } from "@/lib/validation";

export type PlaceOrderResult = { ok: true; message: string } | { ok: false; message: string };

/** Prices and totals come from the database, never from the client. */
export async function placeOrder(input: { items: { id: number; qty: number }[] }): Promise<PlaceOrderResult> {
  const user = await requireUser("user");
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid order" };
  if (!(await rateLimit(`order:${user.id}`, 20, 3600))) {
    return { ok: false, message: "That's a lot of lunch! Please wait a bit before ordering again." };
  }

  // Merge duplicate lines.
  const qtyById = new Map<number, number>();
  for (const { id, qty } of parsed.data.items) qtyById.set(id, Math.min(20, (qtyById.get(id) ?? 0) + qty));

  const menu = await db
    .select({ id: schema.menuItems.id, name: schema.menuItems.name, pricePaise: schema.menuItems.pricePaise })
    .from(schema.menuItems)
    .where(and(inArray(schema.menuItems.id, [...qtyById.keys()]), eq(schema.menuItems.available, true)));

  if (menu.length !== qtyById.size) {
    return { ok: false, message: "Some items in your cart are no longer available. Please review your cart." };
  }

  const lines = menu.map((m) => ({ ...m, qty: qtyById.get(m.id)! }));
  const totalQty = lines.reduce((s, l) => s + l.qty, 0);
  const totalPaise = lines.reduce((s, l) => s + l.qty * l.pricePaise, 0);
  const orderId = randomUUID();

  await db.batch([
    db.insert(schema.orders).values({ id: orderId, userId: user.id, totalQty, totalPaise }),
    db.insert(schema.orderItems).values(
      lines.map((l) => ({ orderId, menuItemId: l.id, name: l.name, unitPricePaise: l.pricePaise, qty: l.qty })),
    ),
  ]);

  revalidatePath("/dashboard/orders");
  return { ok: true, message: `Order placed! ${totalQty} item${totalQty > 1 ? "s" : ""} · ${formatPrice(totalPaise)}` };
}
