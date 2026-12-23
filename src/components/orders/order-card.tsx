import { formatDateTime, formatPrice } from "@/lib/format";
import type { OrderWithItems } from "@/lib/queries";

/** Original .order-tab li: items list on the left, qty/price/date on the right. */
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
    <li style={{ "--i": Math.min(index, 12) } as React.CSSProperties} className="list-card">
      <div className="min-w-0 flex-1">
        {customer}
        <h2 className="mb-2 text-body-lg font-bold">
          Order <span className="font-light text-black/50">#{order.id.slice(0, 8)}</span>
        </h2>
        <ul className="flex flex-wrap gap-2">
          {order.items.map((item) => (
            <li key={item.name} className="rounded-full bg-salmon-soft px-3 py-1 text-small">
              {item.name} <span className="font-bold">× {item.qty}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex shrink-0 flex-wrap items-baseline gap-x-5 gap-y-1 sm:flex-col sm:items-end">
        <p className="text-body-lg font-bold">{formatPrice(order.totalPaise)}</p>
        <p className="text-small font-light">Qty · {order.totalQty}</p>
        <p className="text-small font-light">
          <time dateTime={new Date(order.createdAt).toISOString()}>{formatDateTime(order.createdAt)}</time>
        </p>
      </div>
    </li>
  );
}
