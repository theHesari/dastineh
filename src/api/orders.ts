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
  return sql.begin(async (tx) => {
    const [o] = await tx<{ id: number }[]>`insert into orders ${sql({ user_id: userId, ...address, total })} returning id`;
    for (const i of items) await tx`insert into order_items ${sql({ order_id: o.id, ...i })}`;
    return o.id;
  });
}
