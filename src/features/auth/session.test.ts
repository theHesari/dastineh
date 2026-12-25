// @vitest-environment node
import { expect, it } from "vitest";
import { clientIp, safeNext } from "./session";

it.each(["/dashboard", "/search?q=%D8%A7", "/works/a"])("keeps local path %s", (next) => {
  expect(safeNext(next)).toBe(next);
});

it.each(["//evil.com", "/\\evil.com", "/\t/evil.com", "/\n/evil.com", "https://evil.com", "javascript:alert(1)", "", undefined, "/%09/evil.com"])(
  "rejects %s",
  (next) => {
    const out = safeNext(next);
    expect(out.startsWith("/")).toBe(true);
    expect(new URL(out, "https://dastineh.ir").origin).toBe("https://dastineh.ir");
  },
);

it("trusts only the proxy-appended (rightmost) forwarded address when told to", () => {
  expect(clientIp("6.6.6.6, 1.2.3.4", "1")).toBe("1.2.3.4");
  expect(clientIp("6.6.6.6, 1.2.3.4", undefined)).toBe("local");
  expect(clientIp(null, "1")).toBe("local");
});
