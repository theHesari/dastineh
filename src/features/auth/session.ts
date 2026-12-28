import "server-only";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getUserBySession } from "@/api/auth";
import { isTeam } from "@/api/team";

export { SESSION_COOKIE } from "@/lib/sessionCookie";
import { SESSION_COOKIE } from "@/lib/sessionCookie";

// Only same-site paths (no open redirect). Browsers drop tabs/newlines and read "\\" as "/",
// so "/\t/evil" would become "//evil": reject control characters and backslashes, then confirm the origin.
export function safeNext(next: unknown): string {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//") || /[\u0000-\u001f\u007f\\]/.test(next)) return "/";
  const url = new URL(next, "http://local.invalid");
  return url.origin === "http://local.invalid" ? url.pathname + url.search + url.hash : "/";
}

// Client address for rate limits. Behind our proxy (TRUST_PROXY=1) the rightmost X-Forwarded-For entry is the one
// the proxy added; anything to its left is client-supplied. Without a trusted proxy, ignore the header.
export const clientIp = (forwardedFor: string | null, trustProxy = process.env.TRUST_PROXY) =>
  (trustProxy === "1" && forwardedFor?.split(",").pop()?.trim()) || "local";

export async function getCurrentUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? getUserBySession(token) : null;
}

export async function requireUser(next: string) {
  const user = await getCurrentUser();
  // Artist pages keep the artist colour through sign-in (F-10, F-11.R10).
  const side = next.startsWith("/dashboard/") && next !== "/dashboard/name" ? "&side=artist" : "";
  if (!user) redirect(`/sign-in?next=${encodeURIComponent(next)}${side}`);
  return user;
}

// F-18.R9: team screens look like they don't exist to everyone else (no hint, no data).
export async function requireTeam() {
  const user = await getCurrentUser();
  if (!user || !(await isTeam(user.id))) notFound();
  return user;
}
