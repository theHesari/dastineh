"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getArtistForUser } from "@/api/artists";
import { changePlan, getOwnPlan } from "@/api/plans";
import { requireUser } from "@/features/auth/session";

const isPlan = (p: unknown): p is "studio" | "pro" => p === "studio" || p === "pro";

// F-17.R1: the artist (from the session) switches plan; anything else from the browser is ignored.
export async function choosePlan(plan: unknown): Promise<boolean> {
  const user = await requireUser("/dashboard");
  if (!isPlan(plan)) return false;
  const changed = await changePlan(user.id, plan);
  revalidatePath("/dashboard");
  return changed;
}

export type PlanStepState = { error?: "required"; saved?: "studio" | "pro" };

// F-17.R14: the plan step. A choice is required (no silent default); it is recorded once, through changePlan. The step
// is shown in place (PlanStep), so the page refreshes into the first-work form or «حساب من». No artist profile yet →
// the story step; a plan already chosen changes nothing here (they switch in «طرح من», F-17.R12).
export async function choosePlanFirst(_prev: PlanStepState, form: FormData): Promise<PlanStepState> {
  const user = await requireUser("/dashboard/works/new");
  const artist = await getArtistForUser(user.id);
  if (!artist) redirect("/dashboard/about");
  const already = await getOwnPlan(user.id);
  if (already) return { saved: already };
  const plan = form.get("plan");
  if (!isPlan(plan)) return { error: "required" };
  await changePlan(user.id, plan);
  revalidatePath("/", "layout");
  return { saved: plan };
}
