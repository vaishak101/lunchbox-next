// Restores the demo dataset. Used by `pnpm seed` and the nightly Vercel Cron.
// Plain relative imports so it also runs under Node's TypeScript support.
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { sql } from "drizzle-orm";
import type { NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema.ts";
import { buildSeedOrders, seedMenu, seedMessages, seedUsers } from "./seed-data.ts";

type Db = NeonHttpDatabase<typeof schema>;

export async function resetDemoData(db: Db) {
  // Demo accounts are entered with the one-click buttons, never a password:
  // give them a random, unguessable one.
  const passwordHash = await bcrypt.hash(randomBytes(24).toString("base64url"), 12);

  const priceById = new Map(seedMenu.map((m) => [m.id, m.price * 100]));
  const nameById = new Map(seedMenu.map((m) => [m.id, m.name]));
  const orders = buildSeedOrders();

  const orderRows = orders.map((o) => {
    const totalQty = o.items.reduce((s, i) => s + i.qty, 0);
    const totalPaise = o.items.reduce((s, i) => s + i.qty * priceById.get(i.menuItemId)!, 0);
    return { id: o.id, userId: o.userId, createdAt: o.createdAt, totalQty, totalPaise };
  });
  const itemRows = orders.flatMap((o) =>
    o.items.map((i) => ({
      orderId: o.id,
      menuItemId: i.menuItemId,
      name: nameById.get(i.menuItemId)!,
      unitPricePaise: priceById.get(i.menuItemId)!,
      qty: i.qty,
    })),
  );

  // One batch = one transaction: visitors never see a half-reset database.
  await db.batch([
    db.execute(sql`truncate table order_items, orders, contact_messages, menu_items, users, rate_limits restart identity cascade`),
    db.insert(schema.users).values(seedUsers.map((u) => ({ ...u, passwordHash }))),
    db.insert(schema.menuItems).values(seedMenu.map(({ price, ...m }) => ({ ...m, pricePaise: price * 100 }))),
    db.execute(sql`select setval(pg_get_serial_sequence('menu_items', 'id'), (select max(id) from menu_items))`),
    db.insert(schema.orders).values(orderRows),
    db.insert(schema.orderItems).values(itemRows),
    db.insert(schema.contactMessages).values(seedMessages),
  ]);

  return { users: seedUsers.length, menu: seedMenu.length, orders: orderRows.length, messages: seedMessages.length };
}
