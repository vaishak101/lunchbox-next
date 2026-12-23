import Link from "next/link";
import { logout } from "@/actions/auth";
import { SubmitButton } from "@/components/form";
import { TabNav, type Tab } from "./tab-nav";

/** Original dashboard frame: "Welcome" header + logout, pill tabs, slateblue outlet. */
export function DashboardShell({
  heading,
  badge,
  tabs,
  children,
}: {
  heading: React.ReactNode;
  badge?: string;
  tabs: Tab[];
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="container-lb flex-1 pb-12">
        <header className="flex flex-wrap items-center justify-between gap-4 py-6 md:py-8">
          <div>
            <Link href="/" className="text-small font-bold text-brand hover:underline">
              ← Lunch Box
            </Link>
            <h1 className="mt-1 animate-fade-up text-[2rem] leading-tight font-bold md:text-h1">{heading}</h1>
            {badge && (
              <span className="mt-2 inline-block animate-fade-in rounded-full bg-salmon-soft px-3 py-1 text-xs font-bold tracking-wide text-black/70 uppercase">
                {badge}
              </span>
            )}
          </div>
          <form action={logout}>
            <SubmitButton className="btn-outline py-2.5 text-body" pendingText="Logging out…">
              Logout
            </SubmitButton>
          </form>
        </header>

        <TabNav tabs={tabs} />

        <div className="min-h-[60vh] rounded-pill border-4 border-slate p-3 md:p-6">{children}</div>
      </div>
    </div>
  );
}
