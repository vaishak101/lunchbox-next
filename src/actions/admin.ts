"use server";

import { eq, not } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { getCurrentUser } from "@/lib/auth/dal";
import { hashPassword } from "@/lib/auth/password";
import { fieldErrors, menuItemSchema, newAdminSchema, type FormState } from "@/lib/validation";

const FORBIDDEN: FormState = { ok: false, message: "Only admins can do that. Please log in again." };

async function admin() {
  const user = await getCurrentUser();
  return user?.role === "admin" ? user : null;
}

function menuValues(formData: FormData) {
  return Object.fromEntries(
    ["name", "description", "category", "price", "veg", "available"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
}

export async function saveMenuItem(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await admin())) return FORBIDDEN;
  const values = menuValues(formData);
  const parsed = menuItemSchema.safeParse({
    ...values,
    veg: formData.get("veg") ?? false,
    available: formData.get("available") ?? false,
  });
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values };

  const { price, ...rest } = parsed.data;
  const row = { ...rest, pricePaise: Math.round(price * 100) };
  const id = Number(formData.get("id"));

  const saved = Number.isInteger(id) && id > 0
    ? await db.update(schema.menuItems).set(row).where(eq(schema.menuItems.id, id)).returning({ id: schema.menuItems.id }).catch(uniqueName)
    : await db.insert(schema.menuItems).values(row).returning({ id: schema.menuItems.id }).catch(uniqueName);

  if (saved === "duplicate") return { errors: { name: "An item with this name already exists." }, values };
  if (!saved.length) return { ok: false, message: "That item no longer exists." };

  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return { ok: true, message: id ? `${row.name} updated.` : `${row.name} added to the menu.`, at: Date.now() };
}

function uniqueName(err: unknown): "duplicate" {
  const code = (err as { cause?: { code?: string }; code?: string })?.cause?.code ?? (err as { code?: string })?.code;
  if (code === "23505") return "duplicate";
  throw err;
}

export async function toggleMenuItem(id: number): Promise<FormState> {
  if (!(await admin())) return FORBIDDEN;
  const [row] = await db
    .update(schema.menuItems)
    .set({ available: not(schema.menuItems.available) })
    .where(eq(schema.menuItems.id, id))
    .returning({ name: schema.menuItems.name, available: schema.menuItems.available });
  if (!row) return { ok: false, message: "That item no longer exists." };
  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return { ok: true, message: `${row.name} is now ${row.available ? "available" : "hidden from the menu"}.` };
}

export async function deleteMenuItem(id: number): Promise<FormState> {
  if (!(await admin())) return FORBIDDEN;
  const [row] = await db.delete(schema.menuItems).where(eq(schema.menuItems.id, id)).returning({ name: schema.menuItems.name });
  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return row ? { ok: true, message: `${row.name} deleted.` } : { ok: false, message: "That item was already deleted." };
}

export async function deleteMessage(id: number): Promise<FormState> {
  if (!(await admin())) return FORBIDDEN;
  await db.delete(schema.contactMessages).where(eq(schema.contactMessages.id, id));
  revalidatePath("/admin/messages");
  return { ok: true, message: "Message deleted." };
}

/** Original allowed anyone to POST /admin. Now: admins only, and never from a demo account. */
export async function addAdmin(_prev: FormState, formData: FormData): Promise<FormState> {
  const current = await admin();
  if (!current) return FORBIDDEN;
  if (current.isDemo) {
    return { ok: false, message: "The demo admin can't create real admin accounts. This is disabled for security." };
  }
  const values = Object.fromEntries(["name", "email", "phone"].map((k) => [k, String(formData.get(k) ?? "")]));
  const parsed = newAdminSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values };

  const { name, email, phone, password } = parsed.data;
  const [created] = await db
    .insert(schema.users)
    .values({ name, email, phone, role: "admin", passwordHash: await hashPassword(password) })
    .onConflictDoNothing({ target: schema.users.email })
    .returning({ id: schema.users.id });
  if (!created) return { errors: { email: "An account with this email already exists." }, values };

  revalidatePath("/admin/users");
  return { ok: true, message: `${name} can now log in as an admin.`, at: Date.now() };
}
