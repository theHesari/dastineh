export const NAME_MAX = 60;
export type NameError = "required" | "long";

// F-12.R23: the same name rule as sign-up (F-10): spaces collapsed, 1–60 characters.
export function validateName(raw: unknown): { ok: true; name: string } | { ok: false; error: NameError } {
  const name = String(raw ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  if (!name) return { ok: false, error: "required" };
  if (name.length > NAME_MAX) return { ok: false, error: "long" };
  return { ok: true, name };
}
