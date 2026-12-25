import { toLatinDigits } from "./digits";

// Iranian mobile numbers in any common form → 09xxxxxxxxx, else null (F-10).
export function normalizePhone(input: string): string | null {
  const digits = toLatinDigits(input)
    .replace(/[\s\-()\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "") // spaces and invisible direction marks from pasted numbers
    .replace(/^(?:\+98|0098)0?(?=9)|^98(?=9)/, "0");
  return /^09\d{9}$/.test(digits) ? digits : null;
}
