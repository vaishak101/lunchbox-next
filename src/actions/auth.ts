"use server";

import { and, eq, gt } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db, schema } from "@/db";
import { DEMO_ADMIN_ID, DEMO_USER_ID } from "@/db/seed-data";
import { endSession, startSession } from "@/lib/auth/dal";
import { burnPasswordCheck, createResetToken, hashPassword, hashResetToken, verifyPassword } from "@/lib/auth/password";
import { emailConfigured, sendEmail } from "@/lib/email";
import { appUrl } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import {
  fieldErrors,
  forgotSchema,
  loginSchema,
  resetSchema,
  signupSchema,
  type FormState,
} from "@/lib/validation";

const TOO_MANY: FormState = { ok: false, message: "Too many attempts. Please wait a few minutes and try again." };

/** Echo non-secret fields back so the form keeps what the user typed. */
function keep(formData: FormData, ...names: string[]) {
  return Object.fromEntries(names.map((n) => [n, String(formData.get(n) ?? "")]));
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const role = formData.get("role") === "admin" ? "admin" : "user";
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: keep(formData, "email") };
  if (!(await rateLimit("login", 10, 600))) return TOO_MANY;

  const [user] = await db
    .select({
      id: schema.users.id,
      role: schema.users.role,
      passwordHash: schema.users.passwordHash,
      active: schema.users.active,
    })
    .from(schema.users)
    .where(and(eq(schema.users.email, parsed.data.email), eq(schema.users.role, role)))
    .limit(1);

  const valid = user?.active
    ? await verifyPassword(parsed.data.password, user.passwordHash)
    : await burnPasswordCheck(parsed.data.password);
  if (!user || !valid) {
    return { ok: false, message: "Incorrect email or password.", values: keep(formData, "email") };
  }

  await startSession(user.id, user.role);
  redirect(role === "admin" ? "/admin" : "/dashboard");
}

export async function signup(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = keep(formData, "name", "email", "phone", "address");
  const parsed = signupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values };
  if (!(await rateLimit("signup", 5, 3600))) return TOO_MANY;

  const { name, email, phone, address, password } = parsed.data;
  const [created] = await db
    .insert(schema.users)
    .values({ name, email, phone, address, passwordHash: await hashPassword(password), role: "user" })
    .onConflictDoNothing({ target: schema.users.email })
    .returning({ id: schema.users.id });

  if (!created) return { errors: { email: "An account with this email already exists." }, values };

  await startSession(created.id, "user");
  redirect("/dashboard");
}

/** One-click login into the seeded demo accounts. */
export async function demoLogin(formData: FormData) {
  const role = formData.get("role") === "admin" ? "admin" : "user";
  if (!(await rateLimit("demo", 30, 600))) redirect("/login?error=rate");

  const id = role === "admin" ? DEMO_ADMIN_ID : DEMO_USER_ID;
  const [user] = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(and(eq(schema.users.id, id), eq(schema.users.active, true)))
    .limit(1);
  if (!user) redirect("/login?error=demo");

  await startSession(user.id, role);
  redirect(role === "admin" ? "/admin" : "/dashboard");
}

export async function logout() {
  await endSession();
  redirect("/");
}

export async function forgotPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = forgotSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: keep(formData, "email") };
  if (!emailConfigured() && process.env.NODE_ENV === "production") {
    return { ok: false, message: "Password-reset emails are turned off in this demo." };
  }
  if (!(await rateLimit("forgot", 5, 3600))) return TOO_MANY;

  const [user] = await db
    .select({ id: schema.users.id, isDemo: schema.users.isDemo })
    .from(schema.users)
    .where(and(eq(schema.users.email, parsed.data.email), eq(schema.users.active, true)))
    .limit(1);

  // Same response whether or not the account exists (no account enumeration).
  if (user && !user.isDemo) {
    const { token, hash } = createResetToken();
    await db
      .update(schema.users)
      .set({ resetTokenHash: hash, resetTokenExpiresAt: new Date(Date.now() + 15 * 60_000) })
      .where(eq(schema.users.id, user.id));
    await sendEmail({
      to: parsed.data.email,
      subject: "Reset your Lunch Box password",
      text: `Someone asked to reset your Lunch Box password.\n\nReset it here (valid for 15 minutes):\n${appUrl()}/reset-password?token=${token}\n\nIf this wasn't you, you can ignore this email.`,
    });
  }
  return { ok: true, message: "If that email has an account, a reset link is on its way." };
}

export async function resetPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = resetSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await rateLimit("reset", 10, 3600))) return TOO_MANY;

  const [user] = await db
    .update(schema.users)
    .set({
      passwordHash: await hashPassword(parsed.data.password),
      passwordChangedAt: new Date(),
      resetTokenHash: null,
      resetTokenExpiresAt: null,
    })
    .where(
      and(
        eq(schema.users.resetTokenHash, hashResetToken(parsed.data.token)),
        gt(schema.users.resetTokenExpiresAt, new Date()),
        eq(schema.users.isDemo, false),
      ),
    )
    .returning({ role: schema.users.role });

  if (!user) return { ok: false, message: "This reset link is invalid or has expired. Please request a new one." };
  redirect(user.role === "admin" ? "/admin/login?reset=1" : "/login?reset=1");
}
