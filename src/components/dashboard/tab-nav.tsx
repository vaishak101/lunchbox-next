"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

export type Tab = { href: Route; label: string; exact?: boolean };

/** Segmented control with a sliding green pill behind the active tab. */
export function TabNav({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const activeIndex = tabs.findIndex((t) => (t.exact ? pathname === t.href : pathname.startsWith(t.href)));

  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelectorAll("a")[activeIndex]?.parentElement ?? undefined;
      setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeIndex]);

  return (
    <nav aria-label="Dashboard sections" className="-mx-5 max-w-[calc(100%+2.5rem)] overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:max-w-full md:px-0">
      <ul ref={listRef} className="relative flex w-max gap-1 rounded-full border border-line bg-surface p-1 shadow-[0_10px_30px_-24px_rgb(31_42_31_/_0.6)]">
        {indicator && (
          <li
            aria-hidden
            className="absolute top-1 bottom-1 rounded-full bg-primary shadow-[0_8px_18px_-10px_rgb(31_77_58_/_0.9)] transition-[left,width] duration-500 ease-out-soft"
            style={{ left: indicator.left, width: indicator.width }}
          />
        )}
        {tabs.map((t, i) => (
          <li key={t.href} className="relative z-10">
            <Link
              href={t.href}
              aria-current={i === activeIndex ? "page" : undefined}
              className={`block rounded-full px-5 py-2.5 text-small font-semibold whitespace-nowrap transition-colors duration-300 ${
                i === activeIndex ? "text-white" : "text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
