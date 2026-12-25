"use server";
import { cookies } from "next/headers";
import { saveReport } from "@/api/reports";

export type ReportState = "idle" | "saved" | "invalid";

// Anonymous reporter id in a cookie lets us keep one report per person per work (F-15).
export async function reportListing(_prev: ReportState, form: FormData): Promise<ReportState> {
  const jar = await cookies();
  let reporter = jar.get("dastineh_rid")?.value;
  if (!reporter) {
    reporter = crypto.randomUUID();
    jar.set("dastineh_rid", reporter, { maxAge: 60 * 60 * 24 * 365, sameSite: "lax", httpOnly: true, path: "/" });
  }
  return saveReport(String(form.get("workId") ?? ""), String(form.get("reason") ?? ""), reporter);
}
