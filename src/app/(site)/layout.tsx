import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getCurrentUser } from "@/lib/auth/dal";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <>
      <Header user={user && { role: user.role, name: user.name }} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
