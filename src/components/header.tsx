"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Route } from "next";

type NavUser = { role: "user" | "admin"; name: string } | null;

const guestLinks: { href: Route; label: string }[] = [
  { href: "/signup", label: "Signup" },
  { href: "/login", label: "Login" },
  { href: "/contact", label: "Contact Us" },
  { href: "/about", label: "About Us" },
];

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

  const links: { href: Route; label: string }[] = user
    ? [
        { href: user.role === "admin" ? "/admin" : "/dashboard", label: "My Dashboard" },
        { href: "/contact", label: "Contact Us" },
        { href: "/about", label: "About Us" },
      ]
    : guestLinks;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        scrolled ? "bg-white/85 py-4 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-white py-[30px]"
      }`}
    >
      <div className="container-lb flex items-center justify-between">
        <Link href="/" className="group">
          <h1 className="text-[2rem] font-bold tracking-tight">
            Lunch{" "}
            <span className="relative inline-block text-primary transition-transform duration-300 group-hover:-rotate-3">
              Box
            </span>
          </h1>
        </Link>

        <button
          type="button"
          className="relative z-10 grid size-10 place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`absolute h-0.5 w-6 bg-black transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-2"}`}
          />
          <span className={`absolute h-0.5 w-6 bg-black transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span
            className={`absolute h-0.5 w-6 bg-black transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-2"}`}
          />
        </button>

        <nav
          className={`fixed inset-x-0 top-0 flex flex-col items-center gap-6 bg-white pt-24 pb-10 shadow-lg transition-[transform,opacity] duration-300 ease-out-soft md:static md:translate-y-0 md:flex-row md:gap-10 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none ${
            open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0 md:pointer-events-auto"
          }`}
        >
          <ul className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative text-[1.25rem] text-black after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      active ? "after:scale-x-100" : "after:scale-x-0"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
