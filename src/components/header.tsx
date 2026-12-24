"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Route } from "next";

type NavUser = { role: "user" | "admin"; name: string } | null;

const siteLinks: { href: Route; label: string }[] = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group font-display text-[1.75rem] leading-none font-semibold tracking-tight ${className}`}>
      Lunch{" "}
      <span className="inline-block text-accent-ink transition-transform duration-300 group-hover:-rotate-3">Box</span>
    </Link>
  );
}

export function Header({ user }: { user: NavUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const dashboard: Route = user?.role === "admin" ? "/admin" : "/dashboard";

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        scrolled ? "bg-cream/85 py-3 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-cream py-5 md:py-6"
      }`}
    >
      <div className="container-lb flex items-center justify-between gap-6">
        <Logo />

        <button
          type="button"
          className="relative z-10 grid size-10 place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-2"}`} />
          <span className={`absolute h-0.5 w-6 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-2"}`} />
        </button>

        <nav
          aria-label="Main"
          className={`fixed inset-x-0 top-0 flex flex-col items-center gap-6 bg-cream pt-24 pb-10 shadow-lg transition-[transform,opacity] duration-300 ease-out-soft md:static md:translate-y-0 md:flex-row md:gap-8 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none ${
            open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0 md:pointer-events-auto"
          }`}
        >
          <ul className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
            {siteLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-body font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 ${
                      active ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-3">
            {user ? (
              <Link href={dashboard} className="btn-cta px-5 py-2.5 text-small">
                My dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="btn-outline">
                  Log in
                </Link>
                <Link href="/signup" className="btn-cta px-5 py-2.5 text-small">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
