"use server";

import { db, schema } from "@/db";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema, fieldErrors, type FormState } from "@/lib/validation";

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries(["name", "email", "message"].map((k) => [k, String(formData.get(k) ?? "")]));
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values };
  if (!(await rateLimit("contact", 5, 3600))) {
    return { ok: false, message: "You've sent a few messages already. Please try again later.", values };
  }

  await db.insert(schema.contactMessages).values(parsed.data);
  return { ok: true, message: "Message sent! We'll get back to you soon.", at: Date.now() };
}
