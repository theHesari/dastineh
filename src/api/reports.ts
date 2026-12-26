import "server-only";
import { sql } from "@/db/client";

export const REPORT_REASONS = ["factory", "resold", "misleading"] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];

// F-15: one report per work and reporter; a second tap is a no-op. Inputs are untrusted.
export async function saveReport(workId: string, reason: string, reporter: string): Promise<"saved" | "invalid"> {
  if (!(REPORT_REASONS as readonly string[]).includes(reason) || !reporter) return "invalid";
  const rows = await sql`insert into reports (work_id, reason, reporter)
    select id, ${reason}, ${reporter} from works where id = ${workId} and hidden_at is null
    on conflict (work_id, reporter) do nothing returning id`;
  if (rows.length) return "saved";
  const [exists] = await sql`select 1 from works where id = ${workId} and hidden_at is null`;
  return exists ? "saved" : "invalid";
}
