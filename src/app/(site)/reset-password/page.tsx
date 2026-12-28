import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { ResetForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Reset password" };

export default async function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  const { token } = await searchParams;
  return (
    <AuthShell title="Change Password" description="Choose a new password for your account.">
      {typeof token === "string" && token.length >= 20 ? (
        <ResetForm token={token} />
      ) : (
        <p className="text-body">
          This link is missing its token.{" "}
          <Link href="/forgot-password" className="font-bold text-primary hover:underline">
            Request a new one
          </Link>
          .
        </p>
      )}
    </AuthShell>
  );
}
