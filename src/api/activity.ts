import "server-only";
import { sql } from "@/db/client";

export type ActivityKind = "order" | "work" | "verification" | "report" | "message" | "occasion" | "team" | "plan";
export const ACTIVITY_KINDS: ActivityKind[] = ["order", "work", "verification", "report", "message", "occasion", "team", "plan"];

// F-21.R12: who did what — every team action and every plan change is written here, with the person and the time.
// `target` is the id of what was acted on; listing resolves it to a readable name.
export async function logActivity(actorId: string | null, kind: ActivityKind, action: string, target: string) {
  await sql`insert into activity_log ${sql({ actor_id: actorId, kind, action, target: target.slice(0, 200) })}`;
}

export type LogRow = { id: number; actor: string | null; kind: ActivityKind; action: string; target: string; at: Date };
export const LOG_PAGE = 100;

export async function listActivityLog(kind: ActivityKind | null, page: number): Promise<{ rows: LogRow[]; pages: number }> {
  const where = kind ? sql`where l.kind = ${kind}` : sql``;
  const [{ n }] = await sql`select count(*)::int n from activity_log l ${where}`;
  const rows = await sql<LogRow[]>`select l.id, u.name actor, l.kind, l.action, l.at, coalesce(case l.kind
      when 'work' then (select title from works where id = l.target)
      when 'report' then (select title from works where id = l.target)
      when 'verification' then (select name from artists where id = l.target)
      when 'plan' then (select name from artists where id = l.target)
      when 'occasion' then (select name from occasions where slug = l.target)
      when 'team' then (select name from users where id = l.target)
      when 'message' then (select left(body, 60) from wishes where id::text = l.target)
    end, l.target) target
    from activity_log l left join users u on u.id = l.actor_id ${where} order by l.at desc limit ${LOG_PAGE} offset ${(page - 1) * LOG_PAGE}`;
  return { rows: [...rows], pages: Math.max(1, Math.ceil(n / LOG_PAGE)) };
}
