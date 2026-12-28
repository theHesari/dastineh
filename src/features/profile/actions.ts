"use server";
import { revalidatePath } from "next/cache";
import { saveName } from "@/api/profile";
import { requireUser } from "@/features/auth/session";
import { validateName, type NameError } from "./validate";

export type NameState = { error?: NameError; value?: string; saved?: boolean };

// F-12.R23: the signed-in user renames themselves (an artist's public name follows); nobody else can be named here.
export async function saveMyName(_prev: NameState, form: FormData): Promise<NameState> {
  const user = await requireUser("/dashboard/name");
  const result = validateName(form.get("name"));
  if (!result.ok) return { error: result.error, value: String(form.get("name") ?? "").slice(0, 200) };
  await saveName(user.id, result.name);
  // The name shows on the account head, the artist page and every card: drop every cached page (and the client cache).
  revalidatePath("/", "layout");
  return { saved: true };
}
