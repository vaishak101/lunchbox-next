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
      className="rounded-pill border-2 border-line p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-slate"
    >
      <p className="text-small font-light">{label}</p>
      <p className="mt-1 text-[2rem] leading-tight font-bold tabular-nums">{value}</p>
      {change ? (
        <p className={`mt-1 text-sm ${up ? "text-green-700" : "text-red-700"}`}>
          <span aria-hidden>{up ? "▲" : "▼"}</span> {up ? "+" : ""}
          {change.pct}% <span className="text-black/50">vs {change.label}</span>
        </p>
      ) : (
        <p className="mt-1 text-sm text-black/50">No data for the previous month</p>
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
