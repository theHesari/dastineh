"use server";
import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { getOwnWork, removeWork, updateWork } from "@/api/ownWorks";
import { requireUser } from "@/features/auth/session";
import type { PublishState } from "./actions";
import { checkWork, formPhoto, formValues } from "./formData";
import type { WorkErrors } from "./validate";

// F-12.R24: the artist comes from the session and the work must be theirs; the id arrives bound from the edit page,
// so another artist's id (or a removed work) changes nothing and reads as «not found». The photo is kept unless a
// new one is given.
export async function saveWork(workId: string, _prev: PublishState, form: FormData): Promise<PublishState> {
  const user = await requireUser(`/dashboard/works/${encodeURIComponent(String(workId))}/edit`);
  const current = await getOwnWork(user.id, String(workId));
  if (!current) notFound();
  const result = await checkWork(form);
  const errors: WorkErrors = result.ok ? {} : { ...result.errors };
  const photo = await formPhoto(form, errors);
  const imageUrl = photo?.url ?? current.imageUrl;
  if (!imageUrl && !errors.photo) errors.photo = "required";
  if (!result.ok || !imageUrl || errors.photo) return { errors, values: formValues(form), occasions: form.getAll("occasion").map(String), photo };
  await updateWork(user.id, current.id, result.work, imageUrl);
  revalidatePath("/", "layout"); // the card, product page, artist page, search and «حساب من» all show it
  return { saved: true };
}

// F-12.R24: «حذف» — a soft removal (removeWork) so order lines keep pointing at the work. false: not the artist's.
export async function deleteWork(workId: unknown): Promise<boolean> {
  const user = await requireUser("/dashboard");
  if (typeof workId !== "string") return false;
  const removed = await removeWork(user.id, workId);
  if (removed) revalidatePath("/", "layout");
  return removed;
}
