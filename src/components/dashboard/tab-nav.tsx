"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

export type Tab = { href: Route; label: string; exact?: boolean };

/** Original pill tabs (salmon border, filled when active) with a sliding highlight. */
export function TabNav({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const activeIndex = tabs.findIndex((t) => (t.exact ? pathname === t.href : pathname.startsWith(t.href)));

  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.children[activeIndex] as HTMLElement | undefined;
      setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeIndex]);

  return (
    <nav aria-label="Dashboard sections" className="-mx-4 mb-5 overflow-x-auto px-4 [scrollbar-width:none]">
      <ul ref={listRef} className="relative flex min-w-max gap-3">
        {tabs.map((t, i) => (
          <li key={t.href} className="relative z-10">
            <Link
              href={t.href}
              aria-current={i === activeIndex ? "page" : undefined}
              className={`block rounded-[15px] border border-salmon px-4 py-2.5 text-small font-light transition-colors duration-300 ${
                i === activeIndex ? "" : "hover:bg-salmon-soft"
              }`}
            >
              {t.label}
            </Link>
          </li>
        ))}
        {indicator && (
          <li
            aria-hidden
            className="absolute top-0 bottom-0 rounded-[15px] bg-salmon transition-[left,width] duration-500 ease-out-soft"
            style={{ left: indicator.left, width: indicator.width }}
          />
        )}
      </ul>
    </nav>
  );
}
