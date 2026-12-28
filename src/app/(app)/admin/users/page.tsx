import type { Metadata } from "next";
import { customers } from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth/dal";
import { formatDate, maskEmail, maskPhone } from "@/lib/format";

export const metadata: Metadata = { title: "Admin · Users" };

export default async function AdminUsersPage() {
  const admin = await requireUser("admin");
  const users = await customers();
  const mask = (isDemo: boolean) => admin.isDemo && !isDemo;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-[1.75rem] leading-tight font-semibold">Customers</h2>
        <p className="text-small text-muted">
          {users.filter((u) => u.role === "user").length} customers · {users.filter((u) => u.role === "admin").length} admins
        </p>
      </div>
      <ul className="stagger grid gap-3 md:grid-cols-2">
        {users.map((u, i) => (
          <li key={u.id} style={{ "--i": Math.min(i, 12) } as React.CSSProperties} className="flex flex-col justify-between gap-4 rounded-pill border border-line bg-surface p-5">
            <div className="flex min-w-0 items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-[1.35rem] font-semibold text-primary">
                {u.name.charAt(0)}
              </span>
              <div className="min-w-0 space-y-0.5 text-small">
                <p className="flex flex-wrap items-center gap-2 font-display text-[1.15rem] font-semibold">
                  {u.name}
                  {u.role === "admin" && <span className="rounded-full bg-primary px-2.5 py-0.5 font-sans text-xs font-semibold text-white">Admin</span>}
                  {u.isDemo && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-sans text-xs font-semibold text-accent-ink">Demo</span>}
                </p>
                <p className="break-all text-muted">{mask(u.isDemo) ? maskEmail(u.email) : u.email}</p>
                <p className="text-muted">{mask(u.isDemo) ? maskPhone(u.phone) : u.phone}</p>
                {u.address && <p className="text-muted">{mask(u.isDemo) ? "Address hidden in demo" : u.address}</p>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-line pt-4 text-small">
              {u.role === "user" && <p className="rounded-full bg-cream-deep px-3 py-1 font-semibold">{u.orders} orders</p>}
              <p className="rounded-full bg-cream-deep px-3 py-1 text-muted">Joined {formatDate(u.createdAt)}</p>
              <p className={`ml-auto flex items-center gap-1.5 font-semibold ${u.active ? "text-veg" : "text-nonveg"}`}>
                <span className={`size-2 rounded-full ${u.active ? "bg-veg" : "bg-nonveg"}`} aria-hidden />
                {u.active ? "Active" : "Deactivated"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
