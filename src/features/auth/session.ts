import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserBySession } from "@/api/auth";

export const SESSION_COOKIE = "dastineh_session";

// Only same-site paths: "/x" but never "//host" or "/\host" (no open redirect).
export const safeNext = (next: unknown) =>
  typeof next === "string" && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/";

export async function getCurrentUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? getUserBySession(token) : null;
}

export async function requireUser(next: string) {
  const user = await getCurrentUser();
  if (!user) redirect(`/sign-in?next=${encodeURIComponent(next)}`);
  return user;
}
