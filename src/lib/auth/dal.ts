// Data Access Layer for auth: the authoritative session check. proxy.ts only
// does an optimistic cookie check; every page and action calls these.
import "server-only";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db, schema } from "@/db";
import { SESSION_COOKIE, sessionCookieOptions, signSession, verifySession, type Role } from "./session";

export type CurrentUser = Pick<
  schema.User,
  "id" | "name" | "email" | "phone" | "address" | "role" | "isDemo" | "createdAt"
>;

/** The logged-in, active user, or null. Cached for the duration of one request. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return null;

  const [user] = await db
    .select({
      id: schema.users.id,
      name: schema.users.name,
      email: schema.users.email,
      phone: schema.users.phone,
      address: schema.users.address,
      role: schema.users.role,
      isDemo: schema.users.isDemo,
      active: schema.users.active,
      createdAt: schema.users.createdAt,
      passwordChangedAt: schema.users.passwordChangedAt,
    })
    .from(schema.users)
    .where(eq(schema.users.id, session.sub))
    .limit(1);

  if (!user || !user.active || user.role !== session.role) return null;
  // Reject sessions issued before the last password change.
  if (user.passwordChangedAt && session.iat < Math.floor(user.passwordChangedAt.getTime() / 1000)) {
    return null;
  }
  const { active: _a, passwordChangedAt: _p, ...current } = user;
  return current;
});

export async function requireUser(role: Role = "user"): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user || user.role !== role) {
    if (role === "admin") redirect("/admin/login");
    redirect("/login");
  }
  return user;
}

export async function startSession(userId: string, role: Role) {
  (await cookies()).set(SESSION_COOKIE, await signSession(userId, role), sessionCookieOptions);
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
