"use client";

import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useToast } from "./toast";
import type { FormState } from "@/lib/validation";

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  state?: FormState;
  defaultValue?: string;
  autoComplete?: string;
  placeholder?: string;
  textarea?: boolean;
  required?: boolean;
  children?: React.ReactNode; // <option>s for a select
  className?: string;
};

/** Original .field-wrap: label, input, inline error. Keeps typed value after a failed submit. */
export function Field({
  name,
  label,
  type = "text",
  state,
  defaultValue,
  autoComplete,
  placeholder,
  textarea,
  required = true,
  children,
  className = "",
}: FieldProps) {
  const error = state?.errors?.[name];
  const value = state?.values?.[name] ?? defaultValue;
  const common = {
    id: name,
    name,
    required,
    placeholder,
    autoComplete,
    defaultValue: value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  };
  return (
    <div className={`field ${className}`}>
      <label htmlFor={name}>{label}</label>
      {children ? (
        <select {...common}>{children}</select>
      ) : textarea ? (
        <textarea {...common} />
      ) : (
        <input type={type} {...common} />
      )}
      {error && (
        <p id={`${name}-error`} className="error-msg">
          {error}
        </p>
      )}
    </div>
  );
}

export function SubmitButton({
  children,
  pendingText,
  className = "btn-cta w-full",
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending} aria-busy={pending}>
      {pending && <Spinner />}
      {pending ? (pendingText ?? children) : children}
    </button>
  );
}

export function Spinner() {
  return <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />;
}

/** Shows state.message as a toast whenever an action returns. */
export function useActionToast(state: FormState | undefined) {
  const toast = useToast();
  const last = useRef(state);
  useEffect(() => {
    if (state && state !== last.current && state.message) {
      toast(state.message, state.ok ? "success" : "error");
    }
    last.current = state;
  }, [state, toast]);
}
