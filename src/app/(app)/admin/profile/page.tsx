import type { Metadata } from "next";
import { ProfilePanel } from "@/components/account/profile-panel";
import { AddAdminForm } from "@/components/admin/add-admin-form";
import { requireUser } from "@/lib/auth/dal";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Admin · Profile" };

export default async function AdminProfilePage() {
  const admin = await requireUser("admin");
  return (
    <ProfilePanel
      role="admin"
      profile={{
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
        address: null,
        isDemo: admin.isDemo,
        joined: formatDate(admin.createdAt),
      }}
      extraTab={{ label: "Add New Admin", content: <AddAdminForm isDemo={admin.isDemo} /> }}
    />
  );
}
