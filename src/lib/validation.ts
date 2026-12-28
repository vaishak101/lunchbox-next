// Shared zod schemas: used by server actions (authoritative) and forms.
import { z } from "zod";
import { CATEGORIES } from "@/db/schema";

const name = z.string().trim().min(2, "Please enter your name").max(80);
const email = z.email("Please enter a valid email address").trim().toLowerCase().max(254);
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a valid phone number");
const address = z.string().trim().min(5, "Please enter your address").max(300);
const password = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use at most 72 characters") // bcrypt limit
  .regex(/[a-zA-Z]/, "Include at least one letter")
  .regex(/[0-9]/, "Include at least one number");

const passwords = { password, confirmPassword: z.string() };
const passwordsMatch: [
  (d: { password: string; confirmPassword: string }) => boolean,
  { path: string[]; message: string },
] = [
  (d) => d.password === d.confirmPassword,
  { path: ["confirmPassword"], message: "Your passwords do not match" },
];

export const loginSchema = z.object({ email, password: z.string().min(1, "Please enter your password").max(72) });
export const signupSchema = z.object({ name, email, phone, address, ...passwords }).refine(...passwordsMatch);
export const newAdminSchema = z.object({ name, email, phone, ...passwords }).refine(...passwordsMatch);
export const forgotSchema = z.object({ email });
export const resetSchema = z
  .object({ token: z.string().min(20).max(100), ...passwords })
  .refine(...passwordsMatch);
export const changePasswordSchema = z
  .object({ currentPassword: z.string().min(1, "Enter your current password"), ...passwords })
  .refine(...passwordsMatch);
export const profileSchema = z.object({ name, phone, address: address.optional() });
export const contactSchema = z.object({
  name,
  email,
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
});

export const menuItemSchema = z.object({
  name: z.string().trim().min(2, "Enter the item name").max(80),
  description: z.string().trim().min(5, "Enter a short description").max(300),
  category: z.enum(CATEGORIES, "Pick a category"),
  price: z.coerce.number("Enter a price").positive("Price must be above zero").max(10000),
  veg: z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean()),
  available: z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean()),
});

export const orderSchema = z.object({
  items: z
    .array(z.object({ id: z.number().int().positive(), qty: z.number().int().min(1).max(20) }))
    .min(1, "Your cart is empty")
    .max(30),
});

export type FieldErrors = Record<string, string | undefined>;
export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: FieldErrors;
  values?: Record<string, string>;
  /** Set on success so forms can reset themselves (used as a React key). */
  at?: number;
};

/** First error message per field, for inline display. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
