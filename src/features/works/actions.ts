"use server";
import { access } from "node:fs/promises";
import { join } from "node:path";
import { redirect } from "next/navigation";
import { ensureArtist } from "@/api/artists";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { createWork } from "@/api/works";
import { requireUser } from "@/features/auth/session";
import { processImage, UPLOAD_DIR } from "./image";
import { validateWork, type WorkErrors } from "./validate";

// values/photo come back on errors so the form can refill itself (React resets forms after an action).
export type PublishState = { errors?: WorkErrors; values?: Record<string, string>; occasions?: string[]; photo?: { url: string; name: string } };

const TEXT_FIELDS = ["title", "price", "category", "description", "materials", "dimensions", "stock", "alt"];
const OUR_PHOTO = /^\/media\/[0-9a-f-]{36}\.webp$/;

// A photo processed on an earlier attempt: only our own file names, and the file must exist.
async function earlierPhoto(form: FormData) {
  const url = String(form.get("photoUrl") ?? "");
  if (!OUR_PHOTO.test(url)) return undefined;
  const ok = await access(join(UPLOAD_DIR(), url.split("/").pop()!)).then(() => true, () => false);
  return ok ? { url, name: String(form.get("photoName") ?? "").slice(0, 120) } : undefined;
}

// F-11: the artist comes from the session; the form only carries the work itself.
export async function publishWork(_prev: PublishState, form: FormData): Promise<PublishState> {
  const user = await requireUser("/dashboard/works/new");
  const [categories, occasions] = await Promise.all([listCategories(), listOccasions({ includeInactive: true })]);
  const result = validateWork(form, { categories: categories.map((c) => c.slug), occasions: occasions.map((o) => o.slug) });
  const errors: WorkErrors = result.ok ? {} : { ...result.errors };
  const file = form.get("photo");
  let photo = await earlierPhoto(form);
  if (file instanceof File && file.size > 0) {
    const image = await processImage(file);
    if (image.ok) photo = { url: image.url, name: file.name.slice(0, 120) };
    else errors.photo = image.reason;
  }
  if (!photo && !errors.photo) errors.photo = "required";
  if (!result.ok || !photo || errors.photo) {
    const values = Object.fromEntries(TEXT_FIELDS.map((k) => [k, String(form.get(k) ?? "")]));
    return { errors, values, occasions: form.getAll("occasion").map(String), photo };
  }
  const id = await createWork(await ensureArtist(user), result.work, photo.url);
  redirect(`/dashboard?published=${id}`);
}
