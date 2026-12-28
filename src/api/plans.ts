import "server-only";
import { sql } from "@/db/client";
import type { Plan } from "@/lib/plans";
import { logActivity } from "./activity";

// F-17.R1 (owner, 2026-12-27): the artist chooses Studio or Pro and may change it; the change counts from now for new
// sales (each order line keeps its commission) and the monthly fee is charged by the day.
// F-17.R14: a new artist's first choice is recorded even when it is the column's default (Studio).
export async function changePlan(userId: string, plan: Plan): Promise<boolean> {
  const [a] = await sql<{ id: string; plan: Plan; chosen: boolean }[]>`select id, plan, plan_chosen chosen from artists where user_id = ${userId}`;
  if (!a || (a.chosen && a.plan === plan)) return false;
  await sql.begin(async (tx) => {
    await tx`update artists set plan = ${plan}, plan_chosen = true where id = ${a.id}`;
    await tx`insert into plan_changes ${sql({ artist_id: a.id, plan, changed_by: userId })}`;
  });
  await logActivity(userId, "plan", plan, a.id);
  return true;
}

export type PlanSpan = { plan: Plan; from: Date };

export const listPlanHistory = async (artistId: string): Promise<PlanSpan[]> =>
  [...(await sql<PlanSpan[]>`select plan, changed_at "from" from plan_changes where artist_id = ${artistId} order by changed_at desc`)];

// Subscription fees earned since `since` (null = all time): each plan span × its monthly fee ÷ 30 per day (F-21.R3).
export async function subscriptionIncome(days: number | null, artistId?: string): Promise<number> {
  const since = days ? sql`now() - make_interval(days => ${days})` : sql`'-infinity'::timestamptz`;
  const [{ total }] = await sql`with spans as (
      select artist_id, plan, changed_at s, coalesce(lead(changed_at) over (partition by artist_id order by changed_at), now()) e
      from plan_changes ${artistId ? sql`where artist_id = ${artistId}` : sql``})
    select coalesce(round(sum(extract(epoch from (e - greatest(s, ${since}))) / 86400
      * case plan when 'pro' then 1490000 else 490000 end / 30.0)), 0)::bigint total
    from spans where e > ${since}`;
  return Number(total);
}

// null until the artist has chosen (F-17.R14): no plan is ever shown as theirs by default.
export async function getOwnPlan(userId: string): Promise<Plan | null> {
  const [a] = await sql<{ plan: Plan; chosen: boolean }[]>`select plan, plan_chosen chosen from artists where user_id = ${userId}`;
  return a?.chosen ? a.plan : null;
}
