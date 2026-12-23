import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-forms";
import { DemoButtons } from "@/components/auth/demo-buttons";

export const metadata: Metadata = { title: "Admin login" };

export default async function AdminLoginPage({ searchParams }: PageProps<"/admin/login">) {
  const { reset } = await searchParams;
  return (
    <AuthShell
      title="Welcome Admin"
      description="Sign in to manage the menu, orders and customers."
      aside={<DemoButtons only="admin" />}
    >
      {reset && (
        <p className="mb-6 animate-fade-up rounded-card bg-accent-soft p-4 text-small">
          Password updated. Log in with your new password.
        </p>
      )}
      <LoginForm role="admin" />
    </AuthShell>
  );
}
