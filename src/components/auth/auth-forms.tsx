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
    <form action={action} noValidate className="space-y-7">
      <input type="hidden" name="role" value={role} />
      <Field name="email" label="Enter your Email Address" type="email" autoComplete="email" state={state} />
      <Field name="password" label="Enter your Password" type="password" autoComplete="current-password" state={state} />
      <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
        <Link href="/forgot-password" className="text-body underline-offset-4 hover:underline">
          Forgot Password ?
        </Link>
        <SubmitButton className="btn-cta w-full sm:w-auto sm:min-w-48" pendingText="Logging in…">
          Login!
        </SubmitButton>
      </div>
    </form>
  );
}

export function SignupForm() {
  const [state, action] = useActionState(signup, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="grid gap-7 sm:grid-cols-2">
      <Field name="name" label="Enter your Name" autoComplete="name" state={state} className="sm:col-span-2" />
      <Field name="email" label="Enter your Email Address" type="email" autoComplete="email" state={state} className="sm:col-span-2" />
      <Field name="password" label="Enter your Password" type="password" autoComplete="new-password" state={state} />
      <Field name="confirmPassword" label="Confirm your Password" type="password" autoComplete="new-password" state={state} />
      <Field name="phone" label="Add your Phone Number" type="tel" autoComplete="tel" state={state} />
      <Field name="address" label="Add your Address" autoComplete="street-address" state={state} />
      <div className="sm:col-span-2">
        <SubmitButton pendingText="Creating your account…">SignUp!</SubmitButton>
      </div>
    </form>
  );
}

export function ForgotForm() {
  const [state, action] = useActionState(forgotPassword, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="space-y-7">
      <Field name="email" label="Enter your Email Address" type="email" autoComplete="email" state={state} />
      <SubmitButton pendingText="Sending…">Send Mail!</SubmitButton>
      {state.ok && (
        <p className="animate-fade-up rounded-card bg-salmon-soft p-4 text-small">{state.message}</p>
      )}
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPassword, initial);
  useActionToast(state);
  return (
    <form action={action} noValidate className="space-y-7">
      <input type="hidden" name="token" value={token} />
      <Field name="password" label="New Password" type="password" autoComplete="new-password" state={state} />
      <Field name="confirmPassword" label="Confirm New Password" type="password" autoComplete="new-password" state={state} />
      <SubmitButton pendingText="Saving…">Change Password</SubmitButton>
    </form>
  );
}
