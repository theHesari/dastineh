import "server-only";
import { access } from "node:fs/promises";
import { join } from "node:path";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { processImage, UPLOAD_DIR } from "./image";
import { validateWork, type WorkErrors } from "./validate";

// Shared by publishing (F-11) and editing (F-12.R24) a work: the same fields, limits and photo rules.
export async function checkWork(form: FormData) {
  const [categories, occasions] = await Promise.all([listCategories(), listOccasions({ includeInactive: true })]);
  return validateWork(form, { categories: categories.map((c) => c.slug), occasions: occasions.map((o) => o.slug) });
}

export const TEXT_FIELDS = ["title", "price", "category", "description", "materials", "dimensions", "stock", "alt"];
const OUR_PHOTO = /^\/media\/[0-9a-f-]{36}\.webp$/;

// A photo processed on an earlier attempt: only our own file names, and the file must exist (F-11.R21).
async function earlierPhoto(form: FormData) {
  const url = String(form.get("photoUrl") ?? "");
  if (!OUR_PHOTO.test(url)) return undefined;
  const ok = await access(join(UPLOAD_DIR(), url.split("/").pop()!)).then(() => true, () => false);
  return ok ? { url, name: String(form.get("photoName") ?? "").slice(0, 120) } : undefined;
}

// The work form's photo: a new upload, else the one accepted on an earlier failed attempt. Errors go into `errors`.
export async function formPhoto(form: FormData, errors: WorkErrors) {
  const file = form.get("photo");
  let photo = await earlierPhoto(form);
  if (file instanceof File && file.size > 0) {
    const image = await processImage(file);
    if (image.ok) photo = { url: image.url, name: file.name.slice(0, 120) };
    else errors.photo = image.reason;
  }
  return photo;
}

export const formValues = (form: FormData) => Object.fromEntries(TEXT_FIELDS.map((k) => [k, String(form.get(k) ?? "")]));
