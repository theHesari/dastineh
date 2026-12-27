import "server-only";
import { sql } from "@/db/client";
import { COMMISSION, type Plan } from "@/lib/plans";

type Line = { id: string; qty: number };

// F-09.R12 / F-21: pressing «پرداخت» records the order as awaiting payment. The address must be the buyer's own; works
// must be public and in stock; prices, titles and the artist's commission are copied from the database, never the browser.
export async function placeOrder(userId: string, addressId: string, raw: unknown): Promise<number | null> {
  const lines: Line[] = (Array.isArray(raw) ? raw : [])
    .filter((l): l is Line => typeof l?.id === "string" && Number.isInteger(l?.qty) && l.qty >= 1 && l.qty <= 99)
    .slice(0, 100);
  if (!lines.length) return null;
  const [address] = await sql`select recipient, phone, province, city, street, postal_code from addresses where id = ${addressId} and user_id = ${userId}`;
  if (!address) return null;
  const works = await sql<{ id: string; title: string; price: number; stock: number; artist_id: string; plan: Plan }[]>`
    select w.id, w.title, w.price, w.stock, w.artist_id, a.plan from works w join artists a on a.id = w.artist_id
    where w.id in ${sql(lines.map((l) => l.id))} and w.hidden_at is null and w.stock > 0`;
  const items = lines.flatMap((l) => {
    const w = works.find((x) => x.id === l.id);
    return w ? [{ work_id: w.id, artist_id: w.artist_id, title: w.title, price: w.price, qty: Math.min(l.qty, w.stock), commission_pct: COMMISSION[w.plan] }] : [];
  });
  if (!items.length) return null;
  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  // Pressing «پرداخت» again for the same basket (back from the payment page, a double tap) reuses the open order.
  const key = items.map((i) => `${i.work_id}:${i.qty}`).sort().join(",");
  const [open] = await sql<{ id: number }[]>`select o.id from orders o where o.user_id = ${userId} and o.status = 'awaiting_payment'
    and o.created_at > now() - interval '1 day'
    and (select string_agg(i.work_id || ':' || i.qty, ',' order by i.work_id || ':' || i.qty) from order_items i where i.order_id = o.id) = ${key}
    order by o.created_at desc limit 1`;
  if (open) return open.id;
  return sql.begin(async (tx) => {
    const [o] = await tx<{ id: number }[]>`insert into orders ${sql({ user_id: userId, ...address, total })} returning id`;
    for (const i of items) await tx`insert into order_items ${sql({ order_id: o.id, ...i })}`;
    await tx`insert into order_events ${sql({ order_id: o.id, status: "awaiting_payment", actor_id: userId })}`; // history starts here (F-21.R13)
    return o.id;
  });
}

export type MyOrder = { id: number; status: "awaiting_payment" | "paid" | "shipped" | "delivered" | "cancelled" | "returned"; total: number; createdAt: Date; titles: string[] };

// F-12.R21: a buyer's own orders, newest first, with the titles ordered.
export async function listMyOrders(userId: string): Promise<MyOrder[]> {
  return [...(await sql<MyOrder[]>`select o.id, o.status, o.total, o.created_at "createdAt",
      coalesce((select array_agg(i.title order by i.title) from order_items i where i.order_id = o.id), '{}') titles
    from orders o where o.user_id = ${userId} order by o.created_at desc limit 50`)];
}
