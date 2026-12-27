import "server-only";
import { sql } from "@/db/client";
import { listPlanHistory, subscriptionIncome, type PlanSpan } from "./plans";
import type { OrderStatus } from "./adminLists";

// F-21.R13–R15: one order, one artist, one user — everything the team needs to act on them.
export type OrderDetail = {
  id: number; status: OrderStatus; total: number; createdAt: Date; buyer: string; buyerId: string;
  recipient: string; phone: string; province: string; city: string; street: string; postalCode: string;
  items: { workId: string | null; artistId: string | null; artist: string | null; title: string; price: number; qty: number; pct: number }[];
  events: { status: string; at: Date; actor: string | null }[];
};

export async function getOrderDetail(id: number): Promise<OrderDetail | null> {
  const [o] = await sql`select o.id, o.status, o.total, o.created_at "createdAt", u.name buyer, u.id "buyerId", o.recipient, o.phone,
    o.province, o.city, o.street, o.postal_code "postalCode" from orders o join users u on u.id = o.user_id where o.id = ${id}`;
  if (!o) return null;
  const items = await sql`select i.work_id "workId", i.artist_id "artistId", a.name artist, i.title, i.price, i.qty, i.commission_pct::float pct
    from order_items i left join artists a on a.id = i.artist_id where i.order_id = ${id} order by i.title`;
  const events = await sql`select e.status, e.at, u.name actor from order_events e left join users u on u.id = e.actor_id where e.order_id = ${id} order by e.at`;
  return { ...(o as unknown as OrderDetail), items: [...items] as OrderDetail["items"], events: [...events] as OrderDetail["events"] };
}

export type ArtistOps = {
  id: string; name: string; craft: string | null; city: string | null; plan: "studio" | "pro"; verified: boolean; userId: string | null;
  verification: string | null; sales: number; commission: number; subscription: number; plans: PlanSpan[];
  works: { id: string; title: string; price: number; stock: number; hidden: boolean; featured: boolean }[];
  orders: { id: number; buyer: string; status: OrderStatus; total: number; createdAt: Date }[];
};

const SOLD = sql`('paid', 'shipped', 'delivered')`;

export async function getArtistOps(id: string): Promise<ArtistOps | null> {
  const [a] = await sql`select a.id, a.name, a.craft, a.city, a.plan, a.verified, a.user_id "userId", v.status verification,
      (select coalesce(sum(i.price * i.qty), 0)::bigint from order_items i join orders o on o.id = i.order_id where i.artist_id = a.id and o.status in ${SOLD}) sales,
      (select coalesce(round(sum(i.price * i.qty * i.commission_pct / 100)), 0)::bigint from order_items i join orders o on o.id = i.order_id
        where i.artist_id = a.id and o.status in ${SOLD}) commission
    from artists a left join verifications v on v.artist_id = a.id where a.id = ${id}`;
  if (!a) return null;
  const [works, orders, plans, subscription] = await Promise.all([
    sql`select id, title, price, stock, hidden_at is not null hidden, featured_at is not null featured from works where artist_id = ${id} and removed_at is null order by published_at desc`,
    sql`select distinct o.id, u.name buyer, o.status, o.total, o.created_at "createdAt" from orders o join order_items i on i.order_id = o.id
      join users u on u.id = o.user_id where i.artist_id = ${id} order by o.created_at desc limit 200`,
    listPlanHistory(id), subscriptionIncome(null, id),
  ]);
  return { ...(a as unknown as ArtistOps), sales: Number(a.sales), commission: Number(a.commission), subscription, plans,
    works: [...works] as ArtistOps["works"], orders: [...orders] as ArtistOps["orders"] };
}

export type UserOps = { id: string; name: string; phone: string; team: boolean; joined: Date; artistId: string | null;
  orders: { id: number; status: OrderStatus; total: number; createdAt: Date }[] };

export async function getUserOps(id: string): Promise<UserOps | null> {
  const [u] = await sql`select u.id, u.name, u.phone, u.role = 'team' team, u.created_at joined, a.id "artistId"
    from users u left join artists a on a.user_id = u.id where u.id = ${id}`;
  if (!u) return null;
  const orders = await sql`select id, status, total, created_at "createdAt" from orders where user_id = ${id} order by created_at desc`;
  return { ...(u as unknown as UserOps), team: Boolean(u.team), orders: [...orders] as UserOps["orders"] };
}

export type TeamMember = { id: string; name: string; phone: string; joined: Date };
export const listTeam = async (): Promise<TeamMember[]> =>
  [...(await sql<TeamMember[]>`select id, name, phone, created_at joined from users where role = 'team' order by name`)];

// F-21.R16: add someone who has signed in once (by mobile), or take someone off the team — never yourself.
export async function setTeam(target: { id?: string; phone?: string }, on: boolean, actorId: string): Promise<string | null> {
  const [u] = target.id ? await sql`select id, name from users where id = ${target.id}` : await sql`select id, name from users where phone = ${target.phone ?? ""}`;
  if (!u || (!on && u.id === actorId)) return null;
  await sql`update users set role = ${on ? "team" : null} where id = ${u.id}`;
  return u.name as string;
}
