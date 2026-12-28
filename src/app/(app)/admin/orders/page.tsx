import type { Metadata } from "next";
import { MonthPicker } from "@/components/admin/month-picker";
import { StatTiles } from "@/components/admin/stats";
import { TrendingChart } from "@/components/admin/trending-chart";
import { OrderCard } from "@/components/orders/order-card";
import {
  monthStats,
  ordersInMonth,
  previousMonth,
  recentMonths,
  trendingDishes,
  type MonthKey,
} from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth/dal";
import { maskEmail } from "@/lib/format";

export const metadata: Metadata = { title: "Admin · Orders" };

export default async function AdminOrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  const admin = await requireUser("admin");
  const months = recentMonths(6);
  const { month } = await searchParams;
  const selected = months.find((m) => m.key === month) ?? months[0]!;
  const prevKey = previousMonth(selected.key as MonthKey);

  const [stats, prevStats, trending, orders] = await Promise.all([
    monthStats(selected.key),
    monthStats(prevKey),
    trendingDishes(selected.key),
    ordersInMonth(selected.key),
  ]);
  const prevLabel = new Intl.DateTimeFormat("en-IN", { month: "long" }).format(
    new Date(`${prevKey}-15T00:00:00Z`),
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-[1.75rem] leading-tight font-semibold">Orders</h2>
        <MonthPicker value={selected.key} months={months} />
      </div>

      <StatTiles current={stats} previous={prevStats} previousLabel={prevLabel} />

      <div className="rounded-[28px] border border-line bg-surface p-6 md:p-8">
        <TrendingChart rows={trending} monthLabel={selected.label} />
      </div>

      <section>
        <h3 className="mb-4 font-display text-[1.35rem] font-semibold">
          {orders.length} order{orders.length === 1 ? "" : "s"} in {selected.label}
        </h3>
        {orders.length === 0 ? (
          <p className="rounded-[28px] border border-line bg-surface py-12 text-center text-body text-muted">No orders this month yet.</p>
        ) : (
          <ul key={selected.key} className="stagger space-y-3">
            {orders.map((o, i) => (
              <OrderCard
                key={o.id}
                order={o}
                index={i}
                customer={
                  <p className="mb-2 text-small">
                    <span className="font-semibold">{o.customerName}</span>{" "}
                    <span className="text-muted">
                      {admin.isDemo && !o.customerIsDemo ? maskEmail(o.customerEmail) : o.customerEmail}
                    </span>
                  </p>
                }
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
