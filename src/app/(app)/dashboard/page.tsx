import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/menu-browser";
import { requireUser } from "@/lib/auth/dal";
import { getMenu } from "@/lib/queries";

export const metadata: Metadata = { title: "Menu" };

export default async function DashboardMenuPage() {
  await requireUser("user");
  const menu = await getMenu();
  return (
    <MenuBrowser
      menu={menu.map(({ id, name, description, category, pricePaise, veg }) => ({
        id,
        name,
        description,
        category,
        pricePaise,
        veg,
      }))}
    />
  );
}
