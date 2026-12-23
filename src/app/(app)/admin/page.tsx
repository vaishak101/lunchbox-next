import type { Metadata } from "next";
import { MenuManager } from "@/components/admin/menu-manager";
import { requireUser } from "@/lib/auth/dal";
import { getMenu } from "@/lib/queries";

export const metadata: Metadata = { title: "Admin · Menu" };

export default async function AdminMenuPage() {
  await requireUser("admin");
  const items = await getMenu({ includeUnavailable: true });
  return (
    <MenuManager
      items={items.map(({ id, name, description, category, pricePaise, veg, available }) => ({
        id,
        name,
        description,
        category,
        pricePaise,
        veg,
        available,
      }))}
    />
  );
}
