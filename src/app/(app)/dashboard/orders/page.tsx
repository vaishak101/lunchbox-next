import type { Metadata } from "next";
import Link from "next/link";
import { TiffinArt } from "@/components/home/feature-art";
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
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[1.75rem] leading-tight font-semibold">Your orders</h2>
        {orders.length > 0 && (
          <dl className="flex animate-fade-in gap-3 text-small">
            <div className="rounded-full bg-surface px-4 py-2 ring-1 ring-line">
              <dt className="sr-only">Orders</dt>
              <dd>
                <span className="font-semibold">{orders.length}</span> order{orders.length > 1 ? "s" : ""}
              </dd>
            </div>
            <div className="rounded-full bg-primary px-4 py-2 text-white">
              <dt className="sr-only">Total spent</dt>
              <dd>
                <span className="font-semibold">{formatPrice(spent)}</span> spent
              </dd>
            </div>
          </dl>
        )}
      </div>
      {orders.length === 0 ? (
        <div className="flex animate-fade-up flex-col items-center rounded-[28px] border border-line bg-surface py-14 text-center">
          <div className="mb-4 size-32">
            <TiffinArt />
          </div>
          <p className="mb-6 text-body-lg text-muted">You haven&apos;t ordered anything yet.</p>
          <Link href="/dashboard" className="btn-cta">
            Browse the menu
          </Link>
        </div>
      ) : (
        <ul className="stagger space-y-3">
          {orders.map((o, i) => (
            <OrderCard key={o.id} order={o} index={i} />
          ))}
        </ul>
      )}
    </div>
  );
}
