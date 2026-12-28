"use client";

import { useActionState } from "react";
import { sendMessage } from "@/actions/contact";
import { Field, SubmitButton, useActionToast } from "@/components/form";
import type { FormState } from "@/lib/validation";

export function ContactForm() {
  const [state, action] = useActionState(sendMessage, {} as FormState);
  useActionToast(state);
  // Remount the form after a successful send to clear it.
  return (
    <form key={state.at ?? "form"} action={action} noValidate className="space-y-7">
      <Field name="name" label="Your name" autoComplete="name" state={state} />
      <Field name="email" label="Email address" type="email" autoComplete="email" state={state} />
      <Field name="message" label="Message" textarea placeholder="We would like to book a table for six on Friday…" state={state} />
      <SubmitButton pendingText="Sending…">Send message</SubmitButton>
    </form>
  );
}
