"use client";

import { useActionState } from "react";
import { addAdmin } from "@/actions/admin";
import { Field, SubmitButton, useActionToast } from "@/components/form";
import type { FormState } from "@/lib/validation";

export function AddAdminForm({ isDemo }: { isDemo: boolean }) {
  const [state, action] = useActionState(addAdmin, {} as FormState);
  useActionToast(state);
  return (
    <div className="max-w-xl">
      {isDemo && (
        <p className="mb-6 rounded-card border border-dashed border-accent p-4 text-small">
          For security, the shared demo admin can&apos;t create real admin accounts. You can look at the form, but
          submitting it is blocked on the server.
        </p>
      )}
      <form key={state.at ?? "admin"} action={action} noValidate className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Name" autoComplete="off" state={state} className="sm:col-span-2" />
        <Field name="email" label="Email Address" type="email" autoComplete="off" state={state} className="sm:col-span-2" />
        <Field name="password" label="Password" type="password" autoComplete="new-password" state={state} />
        <Field name="confirmPassword" label="Confirm Password" type="password" autoComplete="new-password" state={state} />
        <Field name="phone" label="Phone Number" type="tel" autoComplete="off" state={state} className="sm:col-span-2" />
        <div className="sm:col-span-2">
          <SubmitButton className="btn-cta text-body" pendingText="Creating…">
            Add Admin
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
