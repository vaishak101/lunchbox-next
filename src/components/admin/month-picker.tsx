"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { Spinner } from "@/components/form";

export function MonthPicker({ value, months }: { value: string; months: { key: string; label: string }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  return (
    <label className="flex items-center gap-3 text-small">
      {pending && <Spinner />}
      <span className="text-muted">Month</span>
      <select
        value={value}
        onChange={(e) => startTransition(() => router.push(`${pathname}?month=${e.target.value}` as never, { scroll: false }))}
        className="rounded-full border border-line bg-surface px-4 py-2.5 text-small font-semibold focus:border-primary focus:shadow-[0_0_0_4px_var(--color-primary-soft)] focus:outline-none"
      >
        {months.map((m) => (
          <option key={m.key} value={m.key}>
            {m.label}
          </option>
        ))}
      </select>
    </label>
  );
}
