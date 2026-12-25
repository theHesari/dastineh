import { NextResponse, type NextRequest } from "next/server";
import { PATH_COOKIE, PATH_MAX_AGE, isUserPath } from "@/lib/path";

// Doors and switch links: remember the choice, then open its landing.
export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string }> }) {
  const { path } = await params;
  if (!isUserPath(path)) return NextResponse.redirect(new URL("/", request.url), 303);
  const res = NextResponse.redirect(new URL(`/${path}`, request.url), 303);
  res.cookies.set(PATH_COOKIE, path, {
    maxAge: PATH_MAX_AGE,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
