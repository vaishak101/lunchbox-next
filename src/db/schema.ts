// Drizzle schema. Imported by the app and by scripts/seed.ts (run with Node's
// built-in TypeScript support), so keep imports relative and avoid TS enums.
import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["user", "admin"]);

export const CATEGORIES = ["starter", "maincourse", "rice", "bread", "dessert"] as const;
export const categoryEnum = pgEnum("menu_category", CATEGORIES);

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    phone: text("phone").notNull(),
    address: text("address"),
    passwordHash: text("password_hash").notNull(),
    role: roleEnum("role").notNull().default("user"),
    // Seeded demo accounts: can't change password/email or be deleted.
    isDemo: boolean("is_demo").notNull().default(false),
    active: boolean("active").notNull().default(true),
    // Sessions issued before this moment are rejected.
    passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }),
    resetTokenHash: text("reset_token_hash"),
    resetTokenExpiresAt: timestamp("reset_token_expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("users_reset_token_idx").on(t.resetTokenHash)],
);

export const menuItems = pgTable(
  "menu_items",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull().unique(),
    description: text("description").notNull(),
    category: categoryEnum("category").notNull(),
    // Money is stored as integer paise (₹1 = 100 paise) to avoid float errors.
    pricePaise: integer("price_paise").notNull(),
    veg: boolean("veg").notNull().default(true),
    available: boolean("available").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [check("menu_price_positive", sql`${t.pricePaise} > 0`)],
);

export const orders = pgTable(
  "orders",
  {
    // Generated in app code so an order and its items can be inserted in one
    // batched (transactional) Neon HTTP request.
    id: uuid("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    totalQty: integer("total_qty").notNull(),
    totalPaise: integer("total_paise").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("orders_user_idx").on(t.userId), index("orders_created_idx").on(t.createdAt)],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: serial("id").primaryKey(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    menuItemId: integer("menu_item_id").references(() => menuItems.id, { onDelete: "set null" }),
    // Snapshot of name and price at order time, so later menu edits don't rewrite history.
    name: text("name").notNull(),
    unitPricePaise: integer("unit_price_paise").notNull(),
    qty: integer("qty").notNull(),
  },
  (t) => [index("order_items_order_idx").on(t.orderId), check("order_item_qty_positive", sql`${t.qty} > 0`)],
);

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Fixed-window rate limiting without an external store.
export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
});

export type User = typeof users.$inferSelect;
export type MenuItem = typeof menuItems.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type Category = (typeof CATEGORIES)[number];
