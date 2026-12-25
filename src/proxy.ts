import { NextResponse, type NextRequest } from "next/server";
import { getUserBySession } from "@/api/auth";
import { isTeam } from "@/api/team";
import { PATH_COOKIE, isUserPath } from "@/lib/path";
import { SESSION_COOKIE } from "@/lib/sessionCookie";

// F-18.R9: /team/* answers exactly like a missing page (404 status and body) for anyone not on the team.
async function guardTeam(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = token ? await getUserBySession(token) : null;
  if (user && (await isTeam(user.id))) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_team-not-found", request.url));
}

// Returning visitors skip the chooser at / (TECHNICAL-SPEC §9.3).
// shortcut: off unless REMEMBER_PATH=on, while the owner tests the chooser; turn on before launch.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/team")) return guardTeam(request);
  if (process.env.REMEMBER_PATH !== "on") return NextResponse.next();
  const path = request.cookies.get(PATH_COOKIE)?.value;
  return isUserPath(path) ? NextResponse.redirect(new URL(`/${path}`, request.url), 307) : NextResponse.next();
}

export const config = { matcher: ["/", "/team", "/team/:path*"] };
