import type { Metadata } from "next";
import Link from "next/link";
import { OrderCard } from "@/components/orders/order-card";
import { requireUser } from "@/lib/auth/dal";
import { formatPrice } from "@/lib/format";
import { getOrdersForUser } from "@/lib/queries";

export const metadata: Metadata = { title: "Your orders" };

export default async function DashboardOrdersPage() {
  const user = await requireUser("user");
  const orders = await getOrdersForUser(user.id);
  const spent = orders.reduce((s, o) => s + o.totalPaise, 0);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-page font-bold">Your Orders!</h2>
        {orders.length > 0 && (
          <p className="animate-fade-in text-body font-light">
            {orders.length} order{orders.length > 1 ? "s" : ""} · {formatPrice(spent)} total
          </p>
        )}
      </div>
      {orders.length === 0 ? (
        <div className="animate-fade-up py-16 text-center">
          <p className="mb-6 text-body-lg font-light">You haven&apos;t ordered anything yet.</p>
          <Link href="/dashboard" className="btn-cta">
            Browse the menu
          </Link>
        </div>
      ) : (
        <ul className="stagger space-y-2.5">
          {orders.map((o, i) => (
            <OrderCard key={o.id} order={o} index={i} />
          ))}
        </ul>
      )}
    </div>
  );
}
