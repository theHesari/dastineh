"use server";
import { revalidatePath } from "next/cache";
import { moveOccasion, renameOccasion, setFeatured, setOccasionActive } from "@/api/curation";
import { logActivity } from "@/api/activity";
import { setTeam } from "@/api/adminDetails";
import { reopenReports, resolveReports, setWorkHidden } from "@/api/teamReports";
import { setVerification, type VerificationStatus } from "@/api/verification";
import { closeWish } from "@/api/wishes";
import { requireTeam } from "@/features/auth/session";
import { normalizePhone } from "@/lib/phone";
import { userIdByPhone } from "@/api/team";

const STATUSES: VerificationStatus[] = ["reviewing", "approved", "declined"];

// F-18.R2–R3: verification changes only here, only by the team. A decline needs a reason for the artist.
export async function decideVerification(form: FormData) {
  const user = await requireTeam();
  const status = String(form.get("status")) as VerificationStatus;
  const reason = String(form.get("reason") ?? "").trim().slice(0, 200);
  if (!STATUSES.includes(status) || (status === "declined" && !reason)) return;
  const from = String(form.get("from")) as VerificationStatus; // what this screen showed: stale screens change nothing
  const artistId = String(form.get("artistId"));
  if (await setVerification(artistId, status, status === "declined" ? reason : undefined, user.id, from)) await logActivity(user.id, "verification", status, artistId);
  revalidatePath("/admin/verifications");
}

// F-18.R4: dismiss the reports, or hide the work (closes its reports too); hiding is reversible.
export async function resolveReport(form: FormData) {
  const user = await requireTeam();
  const resolution = form.get("resolution");
  if (resolution !== "dismissed" && resolution !== "hidden") return;
  const workId = String(form.get("workId"));
  await resolveReports(workId, resolution, user.id);
  await logActivity(user.id, "report", resolution, workId);
  revalidatePath("/admin/reports");
}

export async function unhideWork(form: FormData) {
  const user = await requireTeam();
  const workId = String(form.get("workId"));
  await setWorkHidden(workId, false);
  await logActivity(user.id, "work", "show", workId);
  revalidatePath("/admin/reports");
}

// F-21.R18: a dismissed report can be opened again.
export async function reopenReport(form: FormData) {
  const user = await requireTeam();
  const workId = String(form.get("workId"));
  await reopenReports(workId);
  await logActivity(user.id, "report", "reopened", workId);
  revalidatePath("/admin/reports");
}

// F-18.R5–R6: occasions and featured works. Featuring can't be bought: only the team sets it.
export async function saveOccasion(form: FormData) {
  const user = await requireTeam();
  await renameOccasion(String(form.get("slug")), String(form.get("name") ?? ""));
  await logActivity(user.id, "occasion", "renamed", String(form.get("slug")));
  revalidatePath("/admin/occasions");
}

export async function switchOccasion(form: FormData) {
  const user = await requireTeam();
  await setOccasionActive(String(form.get("slug")), form.get("active") === "1");
  await logActivity(user.id, "occasion", form.get("active") === "1" ? "activated" : "deactivated", String(form.get("slug")));
  revalidatePath("/admin/occasions");
}

export async function reorderOccasion(form: FormData) {
  const user = await requireTeam();
  const dir = form.get("dir");
  if (dir === "up" || dir === "down") await moveOccasion(String(form.get("slug")), dir);
  await logActivity(user.id, "occasion", "moved", String(form.get("slug")));
  revalidatePath("/admin/occasions");
}

export async function toggleFeatured(form: FormData) {
  const user = await requireTeam();
  await setFeatured(String(form.get("workId")), form.get("featured") === "1");
  await logActivity(user.id, "work", form.get("featured") === "1" ? "feature" : "unfeature", String(form.get("workId")));
  revalidatePath("/admin/occasions");
}

// F-18.R17: a buyer's request is marked done once the team has acted on it.
export async function closeWishAction(form: FormData) {
  const user = await requireTeam();
  const id = Number(form.get("id"));
  if (!Number.isSafeInteger(id) || id <= 0) return;
  const reply = String(form.get("reply") ?? "").replace(/\s+/g, " ").trim().slice(0, 500) || null;
  await closeWish(id, reply, user.id);
  await logActivity(user.id, "message", "closed", String(id));
  revalidatePath("/admin/messages");
}

// F-21.R16: add a team member by mobile (they must have signed in once) or take one off — never yourself.
export async function teamMember(form: FormData) {
  const user = await requireTeam();
  const on = form.get("on") === "1";
  const id = String(form.get("id") ?? "") || undefined;
  const phone = normalizePhone(String(form.get("phone") ?? "")) ?? undefined;
  if (!id && !phone) return;
  const [target] = id ? [{ id }] : [];
  const name = await setTeam(target ?? { phone }, on, user.id);
  if (name) await logActivity(user.id, "team", on ? "added" : "removed", id ?? (await userIdByPhone(phone!)) ?? "");
  revalidatePath("/admin/team");
  revalidatePath("/admin/users");
}
