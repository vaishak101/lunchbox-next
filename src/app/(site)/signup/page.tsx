import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/auth-forms";
import { DemoButtons } from "@/components/auth/demo-buttons";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      description="It takes a minute. Your first box is waiting."
      aside={<DemoButtons only="user" />}
    >
      <SignupForm />
      <p className="mt-6 rounded-card bg-cream-deep/70 p-4 text-small text-muted">
        This is a portfolio demo. Please don&apos;t use real personal details; accounts are cleared nightly.
      </p>
      <p className="mt-8 text-small">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
