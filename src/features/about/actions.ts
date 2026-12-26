"use server";
import { ensureArtist, saveAbout as store } from "@/api/artists";
import { requireUser } from "@/features/auth/session";
import { validateAbout, type AboutErrors } from "./validate";

export type AboutState = { errors?: AboutErrors; values?: Record<string, string>; saved?: boolean };

// F-11.R14: the artist comes from the session; the form only carries their words.
export async function saveAbout(_prev: AboutState, form: FormData): Promise<AboutState> {
  const user = await requireUser("/dashboard/about");
  const result = validateAbout(form);
  const values = Object.fromEntries(["craft", "city", "bio"].map((k) => [k, String(form.get(k) ?? "").slice(0, 2000)]));
  if (!result.ok) return { errors: result.errors, values };
  await ensureArtist(user);
  await store(user.id, result.about);
  return { saved: true };
}
