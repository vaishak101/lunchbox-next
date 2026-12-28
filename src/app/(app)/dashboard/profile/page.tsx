import type { Metadata } from "next";
import { ProfilePanel } from "@/components/account/profile-panel";
import { requireUser } from "@/lib/auth/dal";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Profile" };

export default async function DashboardProfilePage() {
  const user = await requireUser("user");
  return (
    <ProfilePanel
      role="user"
      profile={{
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        isDemo: user.isDemo,
        joined: formatDate(user.createdAt),
      }}
    />
  );
}
