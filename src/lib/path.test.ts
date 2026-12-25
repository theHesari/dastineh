// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, it } from "vitest";
import { GET } from "@/app/go/[path]/route";
import { config, proxy } from "@/proxy";

const req = (url: string, cookie?: string) =>
  new NextRequest(new URL(url, "http://localhost"), { headers: cookie ? { cookie } : {} });
const go = (path: string) => GET(req(`/go/${path}`), { params: Promise.resolve({ path }) });

beforeEach(() => { process.env.REMEMBER_PATH = "on"; });
afterEach(() => { delete process.env.REMEMBER_PATH; });

it("always shows the chooser while remembering is switched off", () => {
  delete process.env.REMEMBER_PATH;
  expect((proxy(req("/", "dastineh_path=sell")) as Response).headers.get("location")).toBeNull();
});

it("redirects / to the remembered landing", () => {
  const res = proxy(req("/", "dastineh_path=sell")) as Response;
  expect(res.status).toBe(307);
  expect(new URL(res.headers.get("location")!).pathname).toBe("/sell");
});

it.each([undefined, "dastineh_path=admin"])("shows the chooser for cookie %s", (cookie) => {
  expect((proxy(req("/", cookie)) as Response).headers.get("location")).toBeNull();
});

it("remembers a valid door and opens its landing", async () => {
  const res = await go("shop");
  expect(res.status).toBe(303);
  expect(new URL(res.headers.get("location")!).pathname).toBe("/shop");
  const cookie = res.headers.get("set-cookie")!;
  for (const part of ["dastineh_path=shop", "Max-Age=31536000", "SameSite=lax", "Path=/"]) expect(cookie).toContain(part);
});

it("ignores unknown doors", async () => {
  const res = await go("admin");
  expect(new URL(res.headers.get("location")!).pathname).toBe("/");
  expect(res.headers.get("set-cookie")).toBeNull();
});

it("proxies only the root and the team area", () => {
  expect(config.matcher).toEqual(["/", "/team", "/team/:path*"]);
});
