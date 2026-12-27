import type { Sql } from "postgres";
import { COMMISSION, type Plan } from "@/lib/plans";
import { address, sampleBuyers, sampleOrders, samplePlans, sampleReports, sampleVerifications, sampleWishes } from "./sample/business";

const ago = (days: number, hour = 10) => new Date(Date.now() - days * 86_400_000 - hour * 3_600_000);

// Sample buyers, orders and open queues (F-21). Runs once: skipped when orders already exist.
export async function seedBusiness(sql: Sql) {
  const [{ n }] = await sql`select count(*)::int n from orders`;
  if (n > 0) return;
  await seedPlanHistory(sql);
  const ids: string[] = [];
  for (const b of sampleBuyers) {
    const [u] = await sql`insert into users ${sql({ phone: b.phone, name: b.name, created_at: ago(b.daysAgo) })}
      on conflict (phone) do update set name = excluded.name returning id`;
    ids.push(u.id);
  }
  const works = new Map((await sql`select w.id, w.title, w.price, w.artist_id, a.plan from works w join artists a on a.id = w.artist_id`).map((w) => [w.id, w]));
  for (const [i, [buyer, days, status, lines]] of sampleOrders.entries()) {
    const items = lines.map(([id, qty]) => ({ w: works.get(id)!, qty })).filter((l) => l.w);
    const total = items.reduce((t, l) => t + l.w.price * l.qty, 0);
    const created = ago(days, i % 9);
    const [o] = await sql`insert into orders ${sql({
      user_id: ids[buyer], status, recipient: sampleBuyers[buyer].name, phone: sampleBuyers[buyer].phone, ...address(buyer), total,
      created_at: created, updated_at: created, paid_at: status === "awaiting_payment" || status === "cancelled" ? null : created,
    })} returning id`;
    for (const { w, qty } of items) {
      await sql`insert into order_items ${sql({ order_id: o.id, work_id: w.id, artist_id: w.artist_id, title: w.title, price: w.price, qty, commission_pct: COMMISSION[w.plan as Plan] })}`;
    }
    for (const [k, step] of statusPath(status).entries()) await sql`insert into order_events ${sql({ order_id: o.id, status: step, at: new Date(+created + k * 86_400_000) })}`;
  }
  for (const [artist, status] of sampleVerifications) await sql`insert into verifications ${sql({ artist_id: artist, status, updated_at: ago(2) })} on conflict do nothing`;
  for (const [i, [work, reason, days]] of sampleReports.entries()) await sql`insert into reports ${sql({ work_id: work, reason, reporter: `sample-${i}`, created_at: ago(days) })} on conflict do nothing`;
  for (const [i, [kind, body, phone, days]] of sampleWishes.entries()) await sql`insert into wishes ${sql({ kind, body, phone, requester: `sample-${i}`, created_at: ago(days) })}`;
}

// The steps an order went through to reach its status, one a day (F-21 order history).
const statusPath = (s: string) =>
  s === "awaiting_payment" || s === "cancelled" ? ["awaiting_payment", ...(s === "cancelled" ? ["cancelled"] : [])]
    : ["awaiting_payment", "paid", ...["shipped", "delivered", "returned"].slice(0, ["paid", "shipped", "delivered", "returned"].indexOf(s))];

// Every artist on Studio from 70 days ago; the sample Pro artists moved to Pro 30 days ago (F-17 subscription income).
export async function seedPlanHistory(sql: Sql) {
  await sql`delete from plan_changes`;
  await sql`insert into plan_changes (artist_id, plan, changed_at) select id, 'studio', now() - interval '70 days' from artists`;
  for (const [a, plan] of Object.entries(samplePlans)) {
    await sql`update artists set plan = ${plan} where id = ${a}`;
    await sql`insert into plan_changes ${sql({ artist_id: a, plan, changed_at: ago(30) })}`;
  }
}
