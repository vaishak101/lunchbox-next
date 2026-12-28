"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPassword, login, resetPassword, signup } from "@/actions/auth";
import { Field, SubmitButton, useActionToast } from "@/components/form";
import type { FormState } from "@/lib/validation";

const initial: FormState = {};

export function LoginForm({ role }: { role: "user" | "admin" }) {
  const [state, action] = useActionState(login, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="role" value={role} />
      <Field name="email" label="Email address" type="email" autoComplete="email" state={state} />
      <Field name="password" label="Password" type="password" autoComplete="current-password" state={state} />
      <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
        <Link href="/forgot-password" className="text-small font-semibold text-muted underline-offset-4 hover:text-ink hover:underline">
          Forgot password?
        </Link>
        <SubmitButton className="btn-cta w-full sm:w-auto sm:min-w-48" pendingText="Logging in…">
          Log in
        </SubmitButton>
      </div>
    </form>
  );
}

export function SignupForm() {
  const [state, action] = useActionState(signup, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field name="name" label="Full name" autoComplete="name" state={state} className="sm:col-span-2" />
      <Field name="email" label="Email address" type="email" autoComplete="email" state={state} className="sm:col-span-2" />
      <Field name="password" label="Password" type="password" autoComplete="new-password" state={state} />
      <Field name="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" state={state} />
      <Field name="phone" label="Phone number" type="tel" autoComplete="tel" state={state} />
      <Field name="address" label="Delivery address" autoComplete="street-address" state={state} />
      <div className="sm:col-span-2">
        <SubmitButton pendingText="Creating your account…">Create account</SubmitButton>
      </div>
    </form>
  );
}

export function ForgotForm() {
  const [state, action] = useActionState(forgotPassword, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="space-y-5">
      <Field name="email" label="Email address" type="email" autoComplete="email" state={state} />
      <SubmitButton pendingText="Sending…">Send reset link</SubmitButton>
      {state.ok && (
        <p className="animate-fade-up rounded-card bg-accent-soft p-4 text-small">{state.message}</p>
      )}
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPassword, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <Field name="password" label="New password" type="password" autoComplete="new-password" state={state} />
      <Field name="confirmPassword" label="Confirm new password" type="password" autoComplete="new-password" state={state} />
      <SubmitButton pendingText="Saving…">Save new password</SubmitButton>
    </form>
  );
}
