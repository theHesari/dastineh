import "server-only";
import { sql } from "@/db/client";

// F-18.R4: open reports grouped by work, with every reason given.
export type ReportItem = { workId: string; title: string; artistName: string; count: number; reasons: string[]; latest: Date };
export type HiddenItem = { workId: string; title: string; artistName: string; hiddenAt: Date };

export const listOpenReports = async (): Promise<ReportItem[]> => [
  ...(await sql<ReportItem[]>`select w.id "workId", w.title, a.name "artistName", count(*)::int count,
      array_agg(distinct r.reason) reasons, max(r.created_at) latest
    from reports r join works w on w.id = r.work_id join artists a on a.id = w.artist_id
    where r.resolved_at is null group by w.id, w.title, a.name order by latest desc`),
];

export const listHiddenWorks = async (): Promise<HiddenItem[]> => [
  ...(await sql<HiddenItem[]>`select w.id "workId", w.title, a.name "artistName", w.hidden_at "hiddenAt"
    from works w join artists a on a.id = w.artist_id where w.hidden_at is not null order by w.hidden_at desc`),
];

// Closing reports and hiding happen together, so a hidden work never has open reports left behind.
export async function resolveReports(workId: string, resolution: "dismissed" | "hidden") {
  await sql.begin(async (tx) => {
    await tx`update reports set resolved_at = now(), resolution = ${resolution} where work_id = ${workId} and resolved_at is null`;
    if (resolution === "hidden") await tx`update works set hidden_at = coalesce(hidden_at, now()) where id = ${workId}`;
  });
}

export const setWorkHidden = (workId: string, hidden: boolean) =>
  sql`update works set hidden_at = ${hidden ? sql`coalesce(hidden_at, now())` : null} where id = ${workId}`;
