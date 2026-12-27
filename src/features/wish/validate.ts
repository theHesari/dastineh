import { normalizePhone } from "@/lib/phone";
import type { Wish, WishKind } from "@/types/wish";

export type WishErrors = Partial<{ body: "required" | "long"; phone: "invalid" | "required" }>;
export const WISH_MAX = 300;

// F-02.R13: what they looked for (required, up to 300 characters) and, if they want an answer, a mobile number.
// F-03.R14: an artist's question needs the number, so the team can answer.
export function validateWish(form: FormData): { ok: true; wish: Wish } | { ok: false; errors: WishErrors } {
  const kind: WishKind = form.get("kind") === "question" ? "question" : "wish";
  const body = String(form.get("body") ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  const rawPhone = String(form.get("phone") ?? "").trim();
  const phone = rawPhone ? normalizePhone(rawPhone) : null;
  const errors: WishErrors = {};
  if (body.length < 2) errors.body = "required";
  else if (body.length > WISH_MAX) errors.body = "long";
  if (rawPhone && !phone) errors.phone = "invalid";
  else if (kind === "question" && !rawPhone) errors.phone = "required";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, wish: { kind, body, phone } };
}
