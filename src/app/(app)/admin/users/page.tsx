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
        <h2 className="text-page leading-tight font-bold">View All Users</h2>
        <p className="text-body font-light">
          {users.filter((u) => u.role === "user").length} customers · {users.filter((u) => u.role === "admin").length} admins
        </p>
      </div>
      <ul className="stagger space-y-2.5">
        {users.map((u, i) => (
          <li key={u.id} style={{ "--i": Math.min(i, 12) } as React.CSSProperties} className="list-card">
            <div className="flex min-w-0 items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-black text-body-lg font-bold">
                {u.name.charAt(0)}
              </span>
              <div className="min-w-0 space-y-0.5 text-small">
                <p className="flex flex-wrap items-center gap-2 text-body font-bold">
                  {u.name}
                  {u.role === "admin" && <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs text-white">Admin</span>}
                  {u.isDemo && <span className="rounded-full bg-salmon-soft px-2.5 py-0.5 text-xs font-normal">Demo</span>}
                </p>
                <p className="break-all font-light">{mask(u.isDemo) ? maskEmail(u.email) : u.email}</p>
                <p className="font-light">{mask(u.isDemo) ? maskPhone(u.phone) : u.phone}</p>
                {u.address && <p className="font-light">{mask(u.isDemo) ? "Address hidden in demo" : u.address}</p>}
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-1 text-small sm:flex-col sm:items-end">
              {u.role === "user" && <p className="font-bold">{u.orders} orders</p>}
              <p className="font-light">Joined {formatDate(u.createdAt)}</p>
              <p className={`font-bold ${u.active ? "text-green-700" : "text-red-600"}`}>
                Active : {u.active ? "Yes" : "No"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
