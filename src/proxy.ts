import { NextResponse, type NextRequest } from "next/server";
import { getUserBySession } from "@/api/auth";
import { pageExists } from "@/api/exists";
import { isTeam } from "@/api/team";
import { PATH_COOKIE, isUserPath } from "@/lib/path";
import { SESSION_COOKIE } from "@/lib/sessionCookie";

const ADMIN = process.env.ADMIN_SITE === "on"; // F-21.R1: the admin app is the same code on its own port

const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);
const notFound = (request: NextRequest) => NextResponse.rewrite(new URL("/_team-not-found", request.url));

// Who is asking: no live session (none, or expired) → "signed-out"; signed in → whether they are on the team.
async function visitor(request: NextRequest): Promise<"signed-out" | "team" | "other"> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = token ? await getUserBySession(token) : null;
  if (!user) return "signed-out";
  return (await isTeam(user.id)) ? "team" : "other";
}

// Admin port: «/admin» for the team (signed out → sign-in, back to the admin; signed in but not team → not found);
// sign-in itself is allowed; every other page leads to the admin home.
async function adminSite(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/sign-in") return NextResponse.next();
  if (!under(pathname, "/admin")) return NextResponse.redirect(new URL("/admin", request.url));
  const who = await visitor(request);
  if (who === "team") return NextResponse.next();
  if (who === "signed-out") return NextResponse.redirect(new URL(`/sign-in?next=${encodeURIComponent(pathname + search)}`, request.url));
  return notFound(request);
}

// Public port: /admin (and the old /team) answer exactly like a missing page (F-18.R9, F-21.R1).
// Returning visitors skip the chooser at / (TECHNICAL-SPEC §9.3); off unless REMEMBER_PATH=on.
export async function proxy(request: NextRequest) {
  if (ADMIN) return adminSite(request);
  const { pathname } = request.nextUrl;
  if (under(pathname, "/admin") || under(pathname, "/team")) return notFound(request);
  const subject = /^\/(works|artists|occasions)\/([^/]+)$/.exec(pathname);
  if (subject && !(await pageExists(subject[1] as "works" | "artists" | "occasions", decodeURIComponent(subject[2])))) return notFound(request);
  if (pathname !== "/" || process.env.REMEMBER_PATH !== "on") return NextResponse.next();
  const path = request.cookies.get(PATH_COOKIE)?.value;
  return isUserPath(path) ? NextResponse.redirect(new URL(`/${path}`, request.url), 307) : NextResponse.next();
}

// Pages only: assets, images, uploads and Next internals never pass through.
export const config = { matcher: ["/((?!_next/|media/|samples/|illustrations/|icon.svg|favicon.ico).*)"] };
