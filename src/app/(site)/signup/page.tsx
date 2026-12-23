import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/auth-forms";
import { DemoButtons } from "@/components/auth/demo-buttons";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <AuthShell
      title="Hello,"
      description="Please enter following details to Signup:"
      aside={
        <div className="space-y-4">
          <DemoButtons only="user" />
          <p className="px-2 text-small font-light">
            This is a portfolio demo. Please don&apos;t use real personal details; accounts are cleared nightly.
          </p>
        </div>
      }
    >
      <SignupForm />
      <p className="mt-8 text-small font-light">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
