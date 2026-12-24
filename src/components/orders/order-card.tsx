import { formatDateTime, formatPrice } from "@/lib/format";
import type { OrderWithItems } from "@/lib/queries";

/** Receipt-style order card: number, date and items on the left, total on the right. */
export function OrderCard({
  order,
  index,
  customer,
}: {
  order: Pick<OrderWithItems, "id" | "items" | "totalQty" | "totalPaise" | "createdAt">;
  index: number;
  customer?: React.ReactNode;
}) {
  return (
    <li
      style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
      className="flex flex-col gap-4 rounded-pill border border-line bg-surface p-5 transition-[box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-30px_rgb(31_42_31_/_0.5)] sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div className="min-w-0 flex-1">
        {customer}
        <p className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-[1.2rem] font-semibold">Order #{order.id.slice(-6).toUpperCase()}</span>
          <time dateTime={new Date(order.createdAt).toISOString()} className="text-small text-muted">
            {formatDateTime(order.createdAt)}
          </time>
        </p>
        <ul className="flex flex-wrap gap-2">
          {order.items.map((item) => (
            <li key={item.name} className="rounded-full bg-cream-deep px-3 py-1 text-small">
              {item.name} <span className="font-semibold text-accent-ink">×{item.qty}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex shrink-0 items-baseline justify-between gap-4 border-t border-dashed border-line pt-4 sm:block sm:border-0 sm:pt-0 sm:text-right">
        <p className="font-display text-[1.6rem] leading-none font-semibold">{formatPrice(order.totalPaise)}</p>
        <p className="mt-1 text-small text-muted">
          {order.totalQty} item{order.totalQty > 1 ? "s" : ""}
        </p>
      </div>
    </li>
  );
}
