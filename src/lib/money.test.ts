import { expect, it } from "vitest";
import { toLatinDigits, toPersianDigits } from "./digits";
import { formatToman, parseToman } from "./money";

it("formats Toman with Persian digits and ٬", () => {
  expect(formatToman(480000)).toBe("۴۸۰٬۰۰۰");
  expect(formatToman(0)).toBe("۰");
});

it("converts between digit systems", () => {
  expect(toLatinDigits("٤٨٠")).toBe("480");
  expect(toLatinDigits("۴۸۰")).toBe("480");
  expect(toPersianDigits(1250)).toBe("۱۲۵۰");
});

it.each([
  ["۴۸۰٬۰۰۰", 480000],
  ["٤٨٠٠٠٠", 480000],
  ["480,000", 480000],
  [" ۴۸۰ ۰۰۰ ", 480000],
  ["۴۸۰،۰۰۰", 480000],
  ["\u200f۴۸۰٬۰۰۰\u200e", 480000],
])("parses %s", (input, expected) => {
  expect(parseToman(input)).toBe(expected);
});

it.each(["چهارصد", "", "-5", "12.5", "1000000001", "۰"])("rejects %s", (input) => {
  expect(parseToman(input)).toBeNull();
});
