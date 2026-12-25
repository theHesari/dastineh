import { expect, it } from "vitest";
import { normalizePhone } from "./phone";

it.each(["\u200e۰۹۱۲ ۳۴۵ ۶۷۸۹\u200f", "+98 0912 345 6789", "\u202a09123456789\u202c", "۰۹۱۲ ۳۴۵ ۶۷۸۹", "+98 912 345 6789", "0098-912-345-6789", "٠٩١٢٣٤٥٦٧٨٩", "989123456789", "09123456789"])("normalises %s", (input) => {
  expect(normalizePhone(input)).toBe("09123456789");
});

it.each(["021 1234 5678", "0912345", "", "abc", "09123456789123"])("rejects %s", (input) => {
  expect(normalizePhone(input)).toBeNull();
});
