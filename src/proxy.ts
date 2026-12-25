import { NextResponse, type NextRequest } from "next/server";
import { PATH_COOKIE, isUserPath } from "@/lib/path";

// Returning visitors skip the chooser at / (TECHNICAL-SPEC §9.3).
export function proxy(request: NextRequest) {
  const path = request.cookies.get(PATH_COOKIE)?.value;
  return isUserPath(path) ? NextResponse.redirect(new URL(`/${path}`, request.url), 307) : NextResponse.next();
}

export const config = { matcher: "/" };
