import "server-only";
import { sql } from "@/db/client";

// F-21.R19: CSV exports for the team — every order line, sales per artist, all works, all users. UTF-8 with a BOM so
// spreadsheet apps read Persian correctly.
const cell = (v: unknown) => {
  const s = v instanceof Date ? v.toISOString() : v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (head: string[], rows: Record<string, unknown>[]) =>
  "﻿" + [head.join(","), ...rows.map((r) => head.map((h) => cell(r[h])).join(","))].join("\n") + "\n";

export const EXPORTS = {
  orders: async () => csv(["order_id", "created_at", "status", "buyer", "phone", "city", "work", "artist", "price", "qty", "commission_pct", "order_total"],
    [...(await sql`select o.id order_id, o.created_at, o.status, u.name buyer, o.phone, o.city, i.title work, a.name artist, i.price, i.qty,
      i.commission_pct, o.total order_total from orders o join users u on u.id = o.user_id join order_items i on i.order_id = o.id
      left join artists a on a.id = i.artist_id order by o.id, i.title`)]),
  sales: async () => csv(["artist", "plan", "sold_lines", "sales", "commission"],
    [...(await sql`with sold as (select i.* from order_items i join orders o on o.id = i.order_id where o.status in ('paid', 'shipped', 'delivered'))
      select a.name artist, a.plan, count(s.*)::int sold_lines, coalesce(sum(s.price * s.qty), 0)::bigint sales,
        coalesce(round(sum(s.price * s.qty * s.commission_pct / 100)), 0)::bigint commission
      from artists a left join sold s on s.artist_id = a.id group by a.id, a.name, a.plan order by sales desc`)]),
  works: async () => csv(["id", "title", "artist", "price", "stock", "hidden", "featured"],
    [...(await sql`select w.id, w.title, a.name artist, w.price, w.stock, w.hidden_at is not null hidden, w.featured_at is not null featured
      from works w join artists a on a.id = w.artist_id where w.removed_at is null order by w.published_at desc`)]),
  users: async () => csv(["name", "phone", "role", "joined", "orders"],
    [...(await sql`select u.name, u.phone, coalesce(u.role, case when exists (select 1 from artists where user_id = u.id) then 'artist' else 'buyer' end) role,
      u.created_at joined, (select count(*)::int from orders where user_id = u.id) orders from users u order by u.created_at desc`)]),
} as const;
