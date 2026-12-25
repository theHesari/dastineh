"use server";
import { redirect } from "next/navigation";
import { ensureArtist } from "@/api/artists";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { createWork } from "@/api/works";
import { requireUser } from "@/features/auth/session";
import { processImage } from "./image";
import { validateWork, type WorkErrors } from "./validate";

export type PublishState = { errors?: WorkErrors };

// F-11: the artist comes from the session; the form only carries the work itself.
export async function publishWork(_prev: PublishState, form: FormData): Promise<PublishState> {
  const user = await requireUser("/dashboard/works/new");
  const [categories, occasions] = await Promise.all([listCategories(), listOccasions()]);
  const result = validateWork(form, { categories: categories.map((c) => c.slug), occasions: occasions.map((o) => o.slug) });
  const photo = form.get("photo");
  const hasPhoto = photo instanceof File && photo.size > 0;
  const errors: WorkErrors = result.ok ? {} : { ...result.errors };
  if (!hasPhoto) errors.photo = "required";
  if (!result.ok || !hasPhoto) return { errors };
  const image = await processImage(photo);
  if (!image.ok) return { errors: { photo: image.reason } };
  const id = await createWork(await ensureArtist(user), result.work, image.url);
  redirect(`/dashboard?published=${id}`);
}
