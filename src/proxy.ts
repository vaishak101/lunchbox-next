// Optimistic route protection: only checks the signed cookie (no DB). The
// authoritative check happens in lib/auth/dal.ts on every page and action.
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth/session";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

  const isAdminArea = pathname.startsWith("/admin") && pathname !== "/admin/login";
  if (isAdminArea && session?.role !== "admin") {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  if (pathname.startsWith("/dashboard") && session?.role !== "user") {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  // Already signed in: skip the login pages.
  if ((pathname === "/login" || pathname === "/signup") && session?.role === "user") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  if (pathname === "/admin/login" && session?.role === "admin") {
    return NextResponse.redirect(new URL("/admin", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login", "/signup"],
};
