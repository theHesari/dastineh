"use server";
import { revalidatePath } from "next/cache";
import { ensureArtist, getArtistForUser, saveAbout as store } from "@/api/artists";
import { saveName, setArtistPhoto } from "@/api/profile";
import { requireUser } from "@/features/auth/session";
import { validateName, type NameError } from "@/features/profile/validate";
import { validateAbout, type AboutErrors } from "./validate";

export type AboutState = {
  errors?: AboutErrors & { name?: NameError; photo?: "type" | "size" }; values?: Record<string, string>;
  saved?: boolean; next?: "/dashboard/works/new" | "/dashboard";
};

// F-11.R14, F-12.R23: the artist comes from the session; the form only carries their words. When editing, the form
// also carries their name (users.name and artists.name change together) and, optionally, a new or removed photo.
export async function saveAbout(_prev: AboutState, form: FormData): Promise<AboutState> {
  const user = await requireUser("/dashboard/about");
  const editing = form.has("name");
  const result = validateAbout(form);
  const name = editing ? validateName(form.get("name")) : null;
  const errors: NonNullable<AboutState["errors"]> = result.ok ? {} : { ...result.errors };
  if (name && !name.ok) errors.name = name.error;
  const file = form.get("photo");
  let photo: string | null | undefined = form.get("removePhoto") === "on" ? null : undefined;
  if (file instanceof File && file.size > 0) {
    // Loaded on use: a static import of the sharp module here made every call of this action fail under `next dev`
    // (Turbopack: "Cannot read properties of undefined (reading 'apply')"); the production build was fine.
    const { processImage } = await import("@/features/works/image");
    const image = await processImage(file);
    if (image.ok) photo = image.url;
    else errors.photo = image.reason;
  }
  if (!result.ok || Object.keys(errors).length) {
    const values = Object.fromEntries(["name", "craft", "city", "bio"].map((k) => [k, String(form.get(k) ?? "").slice(0, 2000)]));
    return { errors, values };
  }
  // F-11.R15, F-12.R23: decided here, before saving — the first story leads on to the first work (the plan step shows
  // there first); an edit always goes back to «حساب من».
  const before = await getArtistForUser(user.id);
  const next = !before?.bio && !before?.works.length ? "/dashboard/works/new" : "/dashboard";
  await ensureArtist(user);
  await store(user.id, result.about);
  if (name?.ok) await saveName(user.id, name.name);
  if (photo !== undefined) await setArtistPhoto(user.id, photo);
  // The story, name and photo show on «حساب من», the artist page, product pages and cards (F-12.R23).
  revalidatePath("/", "layout");
  return { saved: true, next };
}

