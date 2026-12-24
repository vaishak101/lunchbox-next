import { logout } from "@/actions/auth";
import { SubmitButton } from "@/components/form";
import { Logo } from "@/components/header";
import { TabNav, type Tab } from "./tab-nav";

/** Dashboard frame: slim top bar, greeting, segmented tabs, content. */
export function DashboardShell({
  heading,
  subheading,
  badge,
  tabs,
  children,
}: {
  heading: React.ReactNode;
  subheading?: string;
  badge?: string;
  tabs: Tab[];
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="border-b border-line bg-cream/90 backdrop-blur-md">
        <div className="container-lb flex items-center justify-between gap-4 py-4">
          <Logo className="text-[1.5rem]" />
          <div className="flex items-center gap-3">
            {badge && (
              <span className="hidden animate-fade-in rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink sm:inline-block">
                {badge}
              </span>
            )}
            <form action={logout}>
              <SubmitButton className="btn-outline px-4 py-2" pendingText="Logging out…">
                Log out
              </SubmitButton>
            </form>
          </div>
        </div>
      </div>

      <div className="container-lb flex-1 pb-16">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-8 pb-8 md:pt-10">
          <div>
            <h1 className="animate-fade-up text-[2.25rem] leading-tight font-semibold tracking-[-0.02em] md:text-h1">
              {heading}
            </h1>
            {subheading && <p className="mt-1 animate-fade-up text-body text-muted [animation-delay:80ms]">{subheading}</p>}
            {badge && (
              <span className="mt-3 inline-block animate-fade-in rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink sm:hidden">
                {badge}
              </span>
            )}
          </div>
          <TabNav tabs={tabs} />
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}
