import { normalizePhone } from "@/lib/phone";
import type { Wish } from "@/types/wish";

export type WishErrors = Partial<{ body: "required" | "long"; phone: "invalid" }>;
export const WISH_MAX = 300;

// F-02.R13: what they looked for (required, up to 300 characters) and, if they want an answer, a mobile number.
export function validateWish(form: FormData): { ok: true; wish: Wish } | { ok: false; errors: WishErrors } {
  const body = String(form.get("body") ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  const rawPhone = String(form.get("phone") ?? "").trim();
  const phone = rawPhone ? normalizePhone(rawPhone) : null;
  const errors: WishErrors = {};
  if (body.length < 2) errors.body = "required";
  else if (body.length > WISH_MAX) errors.body = "long";
  if (rawPhone && !phone) errors.phone = "invalid";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, wish: { body, phone } };
}
