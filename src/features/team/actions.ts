"use server";
import { revalidatePath } from "next/cache";
import { moveOccasion, renameOccasion, setFeatured, setOccasionActive } from "@/api/curation";
import { resolveReports, setWorkHidden } from "@/api/teamReports";
import { setVerification, type VerificationStatus } from "@/api/verification";
import { closeWish } from "@/api/wishes";
import { requireTeam } from "@/features/auth/session";

const STATUSES: VerificationStatus[] = ["reviewing", "approved", "declined"];

// F-18.R2–R3: verification changes only here, only by the team. A decline needs a reason for the artist.
export async function decideVerification(form: FormData) {
  const user = await requireTeam();
  const status = String(form.get("status")) as VerificationStatus;
  const reason = String(form.get("reason") ?? "").trim().slice(0, 200);
  if (!STATUSES.includes(status) || (status === "declined" && !reason)) return;
  const from = String(form.get("from")) as VerificationStatus; // what this screen showed: stale screens change nothing
  await setVerification(String(form.get("artistId")), status, status === "declined" ? reason : undefined, user.id, from);
  revalidatePath("/admin/verifications");
}

// F-18.R4: dismiss the reports, or hide the work (closes its reports too); hiding is reversible.
export async function resolveReport(form: FormData) {
  await requireTeam();
  const resolution = form.get("resolution");
  if (resolution !== "dismissed" && resolution !== "hidden") return;
  await resolveReports(String(form.get("workId")), resolution);
  revalidatePath("/admin/reports");
}

export async function unhideWork(form: FormData) {
  await requireTeam();
  await setWorkHidden(String(form.get("workId")), false);
  revalidatePath("/admin/reports");
}

// F-18.R5–R6: occasions and featured works. Featuring can't be bought: only the team sets it.
export async function saveOccasion(form: FormData) {
  await requireTeam();
  await renameOccasion(String(form.get("slug")), String(form.get("name") ?? ""));
  revalidatePath("/admin/occasions");
}

export async function switchOccasion(form: FormData) {
  await requireTeam();
  await setOccasionActive(String(form.get("slug")), form.get("active") === "1");
  revalidatePath("/admin/occasions");
}

export async function reorderOccasion(form: FormData) {
  await requireTeam();
  const dir = form.get("dir");
  if (dir === "up" || dir === "down") await moveOccasion(String(form.get("slug")), dir);
  revalidatePath("/admin/occasions");
}

export async function toggleFeatured(form: FormData) {
  await requireTeam();
  await setFeatured(String(form.get("workId")), form.get("featured") === "1");
  revalidatePath("/admin/occasions");
}

// F-18.R17: a buyer's request is marked done once the team has acted on it.
export async function closeWishAction(form: FormData) {
  await requireTeam();
  const id = Number(form.get("id"));
  if (!Number.isSafeInteger(id) || id <= 0) return;
  await closeWish(id);
  revalidatePath("/admin/messages");
}
