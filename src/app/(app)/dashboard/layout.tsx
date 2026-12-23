import { DashboardShell } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth/dal";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("user");
  return (
    <DashboardShell
      heading={<>Welcome, {user.name.split(" ")[0]}</>}
      badge={user.isDemo ? "Demo account" : undefined}
      tabs={[
        { href: "/dashboard", label: "Menu", exact: true },
        { href: "/dashboard/orders", label: "Your Orders" },
        { href: "/dashboard/profile", label: "Profile" },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
