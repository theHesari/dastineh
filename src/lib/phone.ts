import { toLatinDigits } from "./digits";

// Iranian mobile numbers in any common form → 09xxxxxxxxx, else null (F-10).
export function normalizePhone(input: string): string | null {
  const digits = toLatinDigits(input).replace(/[\s\-()]/g, "").replace(/^(\+98|0098|98)(?=9)/, "0");
  return /^09\d{9}$/.test(digits) ? digits : null;
}
