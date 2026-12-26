import type { About } from "@/types/about";

export type AboutField = "craft" | "city" | "bio";
export type AboutErrors = Partial<Record<AboutField, "required" | "long">>;
export const ABOUT_LIMITS = { craft: 40, city: 60, bio: 1200 } as const;

const text = (form: FormData, k: AboutField) =>
  String(form.get(k) ?? "").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").replace(/\r/g, "");

// F-11.R14: craft and story required, city optional; the story keeps its paragraphs but not runs of blank lines.
export function validateAbout(form: FormData): { ok: true; about: About } | { ok: false; errors: AboutErrors } {
  const craft = text(form, "craft").replace(/\s+/g, " ").trim();
  const city = text(form, "city").replace(/\s+/g, " ").trim();
  const bio = text(form, "bio").split("\n").map((l) => l.replace(/[ \t]+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  const errors: AboutErrors = {};
  if (!craft) errors.craft = "required";
  else if (craft.length > ABOUT_LIMITS.craft) errors.craft = "long";
  if (city.length > ABOUT_LIMITS.city) errors.city = "long";
  if (!bio) errors.bio = "required";
  else if (bio.length > ABOUT_LIMITS.bio) errors.bio = "long";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, about: { craft, city: city || null, bio } };
}
