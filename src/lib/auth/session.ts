// Session tokens: HS256 JWT in an httpOnly cookie. Edge/proxy-safe (no DB,
// no Node-only APIs) so proxy.ts can import it for optimistic redirects.
import { jwtVerify, SignJWT } from "jose";

export const SESSION_COOKIE = "lb_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type Role = "user" | "admin";
export type SessionPayload = { sub: string; role: Role; iat: number };

function key(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("AUTH_SECRET is missing or too short");
  return new TextEncoder().encode(secret);
}

export async function signSession(userId: string, role: Role): Promise<string> {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .setIssuer("lunchbox")
    .setAudience("lunchbox")
    .sign(key());
}

export async function verifySession(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), {
      algorithms: ["HS256"],
      issuer: "lunchbox",
      audience: "lunchbox",
    });
    const role = payload.role;
    if (typeof payload.sub !== "string" || typeof payload.iat !== "number") return null;
    if (role !== "user" && role !== "admin") return null;
    return { sub: payload.sub, role, iat: payload.iat };
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_TTL_SECONDS,
};
