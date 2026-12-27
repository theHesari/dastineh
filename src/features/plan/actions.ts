"use server";
import { revalidatePath } from "next/cache";
import { changePlan } from "@/api/plans";
import { requireUser } from "@/features/auth/session";

// F-17.R1: the artist (from the session) switches plan; anything else from the browser is ignored.
export async function choosePlan(plan: unknown): Promise<boolean> {
  const user = await requireUser("/dashboard");
  if (plan !== "studio" && plan !== "pro") return false;
  const changed = await changePlan(user.id, plan);
  revalidatePath("/dashboard");
  return changed;
}
