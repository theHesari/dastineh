"use server";
import { revalidatePath } from "next/cache";
import { resolveReports, setWorkHidden } from "@/api/teamReports";
import { setVerification, type VerificationStatus } from "@/api/verification";
import { requireTeam } from "@/features/auth/session";

const STATUSES: VerificationStatus[] = ["reviewing", "approved", "declined"];

// F-18.R2–R3: verification changes only here, only by the team. A decline needs a reason for the artist.
export async function decideVerification(form: FormData) {
  const user = await requireTeam();
  const status = String(form.get("status")) as VerificationStatus;
  const reason = String(form.get("reason") ?? "").trim().slice(0, 200);
  if (!STATUSES.includes(status) || (status === "declined" && !reason)) return;
  await setVerification(String(form.get("artistId")), status, status === "declined" ? reason : undefined, user.id);
  revalidatePath("/team/verifications");
}

// F-18.R4: dismiss the reports, or hide the work (closes its reports too); hiding is reversible.
export async function resolveReport(form: FormData) {
  await requireTeam();
  const resolution = form.get("resolution");
  if (resolution !== "dismissed" && resolution !== "hidden") return;
  await resolveReports(String(form.get("workId")), resolution);
  revalidatePath("/team/reports");
}

export async function unhideWork(form: FormData) {
  await requireTeam();
  await setWorkHidden(String(form.get("workId")), false);
  revalidatePath("/team/reports");
}
