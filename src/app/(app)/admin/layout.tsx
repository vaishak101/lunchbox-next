import { DashboardShell } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth/dal";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireUser("admin");
  return (
    <DashboardShell
      heading="Kitchen admin"
      subheading="Manage the menu, follow orders and keep in touch with diners."
      badge={admin.isDemo ? "Demo admin · customer details masked" : `Signed in as ${admin.name}`}
      tabs={[
        { href: "/admin", label: "Menu", exact: true },
        { href: "/admin/orders", label: "Orders" },
        { href: "/admin/users", label: "Customers" },
        { href: "/admin/messages", label: "Messages" },
        { href: "/admin/profile", label: "Profile" },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
