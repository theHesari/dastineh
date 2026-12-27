"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ensureArtist } from "@/api/artists";
import { getOwnPlan } from "@/api/plans";
import { createWork } from "@/api/works";
import { requireUser } from "@/features/auth/session";
import { checkWork, formPhoto, formValues } from "./formData";
import type { WorkErrors } from "./validate";

// values/photo come back on errors so the form can refill itself (React resets forms after an action).
export type PublishState = {
  errors?: WorkErrors; values?: Record<string, string>; occasions?: string[]; photo?: { url: string; name: string }; saved?: boolean;
};

// F-11: the artist comes from the session; the form only carries the work itself.
export async function publishWork(_prev: PublishState, form: FormData): Promise<PublishState> {
  const user = await requireUser("/dashboard/works/new");
  const result = await checkWork(form);
  const errors: WorkErrors = result.ok ? {} : { ...result.errors };
  const photo = await formPhoto(form, errors);
  if (!photo && !errors.photo) errors.photo = "required";
  if (!result.ok || !photo || errors.photo) return { errors, values: formValues(form), occasions: form.getAll("occasion").map(String), photo };
  const artistId = await ensureArtist(user);
  // F-17.R14: no work before the artist has chosen a plan.
  if (!(await getOwnPlan(user.id))) redirect("/dashboard/works/new");
  const id = await createWork(artistId, result.work, photo.url);
  revalidatePath("/", "layout");
  redirect(`/dashboard?published=${id}`);
}
