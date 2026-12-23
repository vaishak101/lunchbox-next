import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-forms";
import { DemoButtons } from "@/components/auth/demo-buttons";

export const metadata: Metadata = { title: "Login" };

const notices: Record<string, string> = {
  reset: "Password updated. Log in with your new password.",
  rate: "Too many attempts. Please wait a few minutes.",
  demo: "The demo account isn't available right now. Please try again shortly.",
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const notice = sp.reset ? notices.reset : typeof sp.error === "string" ? notices[sp.error] : undefined;
  return (
    <AuthShell
      title="Hello,"
      description="Please enter following details to login:"
      aside={<DemoButtons />}
    >
      {notice && <p className="mb-6 animate-fade-up rounded-card bg-salmon-soft p-4 text-small">{notice}</p>}
      <LoginForm role="user" />
      <p className="mt-8 text-small font-light">
        New here?{" "}
        <Link href="/signup" className="font-bold text-brand underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
