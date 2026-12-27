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

it("always shows the chooser while remembering is switched off", async () => {
  delete process.env.REMEMBER_PATH;
  expect((await proxy(req("/", "dastineh_path=sell"))).headers.get("location")).toBeNull();
});

it("redirects / to the remembered landing", async () => {
  const res = await proxy(req("/", "dastineh_path=sell"));
  expect(res.status).toBe(307);
  expect(new URL(res.headers.get("location")!).pathname).toBe("/sell");
});

it.each([undefined, "dastineh_path=admin"])("shows the chooser for cookie %s", async (cookie) => {
  expect((await proxy(req("/", cookie))).headers.get("location")).toBeNull();
});

it("F-21.R1: the public site answers /admin and /team like missing pages and leaves other pages alone", async () => {
  for (const path of ["/admin", "/admin/orders", "/team"]) expect((await proxy(req(path))).headers.get("x-middleware-rewrite"), path).toContain("/_team-not-found");
  expect((await proxy(req("/shop"))).headers.get("x-middleware-rewrite")).toBeNull();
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

it("runs on pages, never on assets, images or Next internals", () => {
  const re = new RegExp(`^${config.matcher[0]}$`);
  for (const p of ["/", "/admin", "/shop", "/sign-in"]) expect(re.test(p), p).toBe(true);
  for (const p of ["/_next/static/x.js", "/media/a.webp", "/samples/works/b.webp", "/icon.svg"]) expect(re.test(p), p).toBe(false);
});
