"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db";
import { endSession, getCurrentUser, startSession } from "@/lib/auth/dal";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { rateLimit } from "@/lib/rate-limit";
import { changePasswordSchema, fieldErrors, profileSchema, type FormState } from "@/lib/validation";

const DEMO_LOCKED: FormState = {
  ok: false,
  message: "Demo accounts are read-only here. Sign up for your own account to try this.",
};
const SIGNED_OUT: FormState = { ok: false, message: "Your session has expired. Please log in again." };

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return SIGNED_OUT;
  if (user.isDemo) return DEMO_LOCKED;

  const raw = Object.fromEntries(formData);
  // Admins have no delivery address.
  const parsed = profileSchema.safeParse(user.role === "admin" ? { ...raw, address: undefined } : raw);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (user.role === "user" && !parsed.data.address) return { errors: { address: "Please enter your address" } };

  await db
    .update(schema.users)
    .set({ name: parsed.data.name, phone: parsed.data.phone, ...(user.role === "user" && { address: parsed.data.address }) })
    .where(eq(schema.users.id, user.id));

  revalidatePath(user.role === "admin" ? "/admin" : "/dashboard", "layout");
  return { ok: true, message: "Profile updated.", at: Date.now() };
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return SIGNED_OUT;
  if (user.isDemo) return DEMO_LOCKED;

  const parsed = changePasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await rateLimit(`pw:${user.id}`, 5, 900))) return { ok: false, message: "Too many attempts. Try again later." };

  const [row] = await db
    .select({ hash: schema.users.passwordHash })
    .from(schema.users)
    .where(eq(schema.users.id, user.id));
  if (!row || !(await verifyPassword(parsed.data.currentPassword, row.hash))) {
    return { errors: { currentPassword: "Your current password is wrong." } };
  }

  await db
    .update(schema.users)
    .set({ passwordHash: await hashPassword(parsed.data.password), passwordChangedAt: new Date() })
    .where(eq(schema.users.id, user.id));

  // Other sessions are now invalid; issue a fresh one for this browser.
  await startSession(user.id, user.role);
  return { ok: true, message: "Password changed. You've been signed out everywhere else.", at: Date.now() };
}

/** Deactivates the account (original behaviour) and frees the email for reuse. */
export async function deactivateAccount(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return SIGNED_OUT;
  if (user.isDemo) return DEMO_LOCKED;
  if (formData.get("confirm") !== "DELETE") return { errors: { confirm: 'Type "DELETE" to confirm' } };

  await db
    .update(schema.users)
    .set({ active: false, email: `deleted+${user.id}@lunchbox.invalid`, resetTokenHash: null })
    .where(eq(schema.users.id, user.id));

  await endSession();
  redirect("/?goodbye=1");
}
