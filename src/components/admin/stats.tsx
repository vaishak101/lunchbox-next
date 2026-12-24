import { formatPrice } from "@/lib/format";

type Delta = { pct: number; label: string } | null;

function delta(current: number, previous: number, label: string): Delta {
  if (!previous) return null;
  return { pct: Math.round(((current - previous) / previous) * 100), label };
}

/** Stat tile: sentence-case label, semibold value, signed delta vs a named period. */
function StatTile({ label, value, change, index }: { label: string; value: string; change: Delta; index: number }) {
  const up = change && change.pct >= 0;
  return (
    <div
      style={{ "--i": index } as React.CSSProperties}
      className="rounded-pill border border-line bg-surface p-6 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-30px_rgb(31_42_31_/_0.5)]"
    >
      <p className="text-small text-muted">{label}</p>
      <p className="mt-2 font-display text-[2.25rem] leading-none font-semibold tabular-nums">{value}</p>
      {change ? (
        <p className={`mt-3 text-sm ${up ? "text-veg" : "text-nonveg"}`}>
          <span aria-hidden>{up ? "▲" : "▼"}</span> {up ? "+" : ""}
          {change.pct}% <span className="text-muted">vs {change.label}</span>
        </p>
      ) : (
        <p className="mt-3 text-sm text-muted">No data for the previous month</p>
      )}
    </div>
  );
}

type Stats = { orders: number; revenue: number; avg: number };

export function StatTiles({ current, previous, previousLabel }: { current: Stats; previous: Stats; previousLabel: string }) {
  return (
    <div className="stagger grid gap-3 sm:grid-cols-3">
      <StatTile index={0} label="Orders" value={current.orders.toLocaleString("en-IN")} change={delta(current.orders, previous.orders, previousLabel)} />
      <StatTile index={1} label="Revenue" value={formatPrice(current.revenue)} change={delta(current.revenue, previous.revenue, previousLabel)} />
      <StatTile index={2} label="Average order" value={formatPrice(current.avg)} change={delta(current.avg, previous.avg, previousLabel)} />
    </div>
  );
}
