import { formatPrice } from "@/lib/format";

type Row = { name: string; qty: number; revenue: number };

/**
 * Single-series horizontal bars (slateblue, validated against white).
 * ≤24px bars with a 4px rounded data end, value at the tip, hover tooltip,
 * and a screen-reader table carrying the same numbers.
 */
export function TrendingChart({ rows, monthLabel }: { rows: Row[]; monthLabel: string }) {
  if (rows.length === 0) {
    return <p className="py-10 text-center text-body font-light">No orders in {monthLabel} yet.</p>;
  }
  const max = Math.max(...rows.map((r) => r.qty));

  return (
    <figure>
      <figcaption className="mb-4 text-body-lg font-bold">Trending dishes · {monthLabel}</figcaption>
      <ol className="space-y-0.5" aria-hidden>
        {rows.map((r, i) => (
          <li key={r.name} className="group relative grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 rounded-md py-1.5 hover:bg-black/[0.03] sm:grid-cols-[minmax(0,12rem)_1fr]">
            <span className="truncate text-right text-small">{r.name}</span>
            <span className="flex items-center gap-2">
              <span
                className="h-5 origin-left animate-[bar-grow_0.9s_var(--ease-out-soft)_both] rounded-r-[4px] bg-slate"
                style={{ width: `${(r.qty / max) * 85}%`, animationDelay: `${i * 70}ms` }}
              />
              <span className="text-small font-bold tabular-nums">{r.qty}</span>
            </span>
            {/* Hover tooltip */}
            <span className="pointer-events-none absolute -top-9 left-1/2 z-10 translate-y-1 rounded-card bg-black px-3 py-1.5 text-xs whitespace-nowrap text-white opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100">
              {r.name}: {r.qty} ordered · {formatPrice(r.revenue)}
            </span>
          </li>
        ))}
      </ol>
      <table className="sr-only">
        <caption>Top dishes by quantity ordered in {monthLabel}</caption>
        <thead>
          <tr>
            <th>Dish</th>
            <th>Quantity</th>
            <th>Revenue</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td>{r.qty}</td>
              <td>{formatPrice(r.revenue)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
