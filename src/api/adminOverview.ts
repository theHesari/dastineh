import "server-only";
import { sql } from "@/db/client";
import { subscriptionIncome } from "./plans";

// F-21.R3–R6: what the admin overview shows. `days` limits period figures (null = all time). Money in Toman.
const SOLD = sql`('paid', 'shipped', 'delivered')`; // paid for and not returned or cancelled

export type Overview = {
  users: number; newUsers: number; artists: number; verified: number; works: number; hidden: number;
  orders: number; awaiting: number; sales: number; income: number; commission: number; subscription: number;
  todo: { verifications: number; reports: number; messages: number };
};

export async function getOverview(days: number | null): Promise<Overview> {
  const since = days ? sql`now() - make_interval(days => ${days})` : sql`'-infinity'::timestamptz`;
  const [r] = await sql<Overview[]>`select
    (select count(*)::int from users) users,
    (select count(*)::int from users where created_at > ${since}) "newUsers",
    (select count(*)::int from artists) artists,
    (select count(*)::int from artists where verified) verified,
    (select count(*)::int from works where hidden_at is null) works,
    (select count(*)::int from works where hidden_at is not null and removed_at is null) hidden,
    (select count(*)::int from orders where created_at > ${since} and status <> 'cancelled') orders,
    (select count(*)::int from orders where status = 'awaiting_payment') awaiting,
    (select coalesce(sum(total), 0)::bigint from orders where created_at > ${since} and status in ${SOLD}) sales,
    (select coalesce(round(sum(i.price * i.qty * i.commission_pct / 100)), 0)::bigint from order_items i join orders o on o.id = i.order_id
      where o.created_at > ${since} and o.status in ${SOLD}) income,
    json_build_object(
      'verifications', (select count(*)::int from verifications where status in ('requested', 'reviewing')),
      'reports', (select count(distinct work_id)::int from reports where resolved_at is null),
      'messages', (select count(*)::int from wishes where done_at is null)) todo`;
  // F-21.R3: Dastineh's income = commission on sold lines + subscription fees (plan spans × monthly fee, by the day).
  const commission = Number(r.income), subscription = await subscriptionIncome(days);
  return { ...r, sales: Number(r.sales), commission, subscription, income: commission + subscription };
}

export type Week = { start: Date; users: number; works: number; orders: number };

// The last eight weeks, oldest first: new users, new works, orders placed.
export async function listWeeks(): Promise<Week[]> {
  return [...(await sql<Week[]>`select w.start,
      (select count(*)::int from users where created_at >= w.start and created_at < w.start + interval '7 days') users,
      (select count(*)::int from works where published_at >= w.start and published_at < w.start + interval '7 days') works,
      (select count(*)::int from orders where created_at >= w.start and created_at < w.start + interval '7 days') orders
    from generate_series(date_trunc('week', now()) - interval '7 weeks', date_trunc('week', now()), interval '1 week') w(start)
    order by w.start`)];
}

export type Activity = { kind: "user" | "work" | "order" | "report"; who: string; what: string; at: Date };

// The latest things that happened, newest first.
export async function listActivity(limit = 8): Promise<Activity[]> {
  return [...(await sql<Activity[]>`select * from (
      select 'user' kind, name who, '' what, created_at at from users
      union all select 'work', a.name, w.title, w.published_at from works w join artists a on a.id = w.artist_id
      union all select 'order', u.name, o.total::text, o.created_at from orders o join users u on u.id = o.user_id
      union all select 'report', a.name, w.title, r.created_at from reports r join works w on w.id = r.work_id join artists a on a.id = w.artist_id
    ) e order by at desc limit ${limit}`)];
}
