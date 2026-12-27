import "server-only";
import { sql } from "@/db/client";

// F-21.R7–R10: the admin tables. Read-only here; actions live in their own api modules.
export type OrderStatus = "awaiting_payment" | "paid" | "shipped" | "delivered" | "cancelled" | "returned";
export type OrderRow = { id: number; buyer: string; phone: string; city: string; items: number; total: number; status: OrderStatus; createdAt: Date };

export const PAGE = 100; // F-21.R7: long lists come in pages of 100

const pages = (n: number) => Math.max(1, Math.ceil(n / PAGE));
const at = (page: number) => (Math.max(1, page) - 1) * PAGE;

export async function listOrders(page = 1): Promise<{ rows: OrderRow[]; pages: number }> {
  const [{ n }] = await sql`select count(*)::int n from orders`;
  const rows = await sql<OrderRow[]>`select o.id, u.name buyer, o.phone, o.city,
      (select coalesce(sum(qty), 0)::int from order_items where order_id = o.id) items, o.total, o.status, o.created_at "createdAt"
    from orders o join users u on u.id = o.user_id order by o.created_at desc limit ${PAGE} offset ${at(page)}`;
  return { rows: [...rows], pages: pages(n) };
}

// What may follow each status (F-21.R8): the team moves an order along, or cancels one still awaiting payment. Until a
// payment gateway exists, a payment received another way (card to card) is recorded by hand: awaiting → paid.
export const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus[]>> = {
  awaiting_payment: ["paid", "cancelled"], paid: ["shipped"], shipped: ["delivered"], delivered: ["returned"],
};

// Recording a payment takes the pieces out of stock (F-21.R8); it fails if any work no longer has enough.
export async function setOrderStatus(id: number, from: OrderStatus, to: OrderStatus, actorId: string | null = null): Promise<boolean> {
  if (!NEXT_STATUS[from]?.includes(to)) return false;
  return sql.begin(async (tx) => {
    const rows = await tx`update orders set status = ${to}, updated_at = now(), paid_at = case when ${to} = 'paid' then now() else paid_at end
      where id = ${id} and status = ${from} returning id`;
    if (!rows.length) return false;
    await tx`insert into order_events ${sql({ order_id: id, status: to, actor_id: actorId })}`;
    await tx`insert into activity_log ${sql({ actor_id: actorId, kind: "order", action: to, target: String(id) })}`;
    if (to !== "paid") return true;
    const short = await tx`update works w set stock = w.stock - i.qty from order_items i
      where i.order_id = ${id} and i.work_id = w.id and w.stock >= i.qty returning w.id`;
    const [{ n }] = await tx`select count(*)::int n from order_items where order_id = ${id} and work_id is not null`;
    if (short.length < n) throw new ShortStock();
    return true;
  }).catch((e) => { if (e instanceof ShortStock) return false; throw e; });
}

class ShortStock extends Error {}

export type ArtistRow = { id: string; name: string; craft: string | null; city: string | null; verified: boolean; plan: "studio" | "pro"; works: number; sold: number };

export const listArtists = async (): Promise<ArtistRow[]> => [...(await sql<ArtistRow[]>`
  select a.id, a.name, a.craft, a.city, a.verified, a.plan,
    (select count(*)::int from works where artist_id = a.id and hidden_at is null) works,
    (select coalesce(sum(i.price * i.qty), 0)::bigint from order_items i join orders o on o.id = i.order_id
      where i.artist_id = a.id and o.status in ('paid', 'shipped', 'delivered')) sold
  from artists a order by a.name`)].map((a) => ({ ...a, sold: Number(a.sold) }));

export type WorkRow = { id: string; title: string; artist: string; price: number; stock: number; hidden: boolean; featured: boolean; image: string | null };

export async function listWorks(page = 1): Promise<{ rows: WorkRow[]; pages: number }> {
  // Works their artist removed (F-12.R24) are kept for order lines but not listed.
  const [{ n }] = await sql`select count(*)::int n from works where removed_at is null`;
  const rows = await sql<WorkRow[]>`select w.id, w.title, a.name artist, w.price, w.stock, w.hidden_at is not null hidden,
      w.featured_at is not null featured, w.image_url image
    from works w join artists a on a.id = w.artist_id where w.removed_at is null order by w.published_at desc limit ${PAGE} offset ${at(page)}`;
  return { rows: [...rows], pages: pages(n) };
}

export type UserRow = { id: string; name: string; phone: string; role: "team" | "artist" | "buyer"; orders: number; joined: Date };

export async function listUsers(page = 1): Promise<{ rows: UserRow[]; pages: number }> {
  const [{ n }] = await sql`select count(*)::int n from users`;
  const rows = await sql<UserRow[]>`select u.id, u.name, u.phone, u.created_at joined,
      case when u.role = 'team' then 'team' when exists (select 1 from artists where user_id = u.id) then 'artist' else 'buyer' end role,
      (select count(*)::int from orders where user_id = u.id) orders
    from users u order by u.created_at desc limit ${PAGE} offset ${at(page)}`;
  return { rows: [...rows], pages: pages(n) };
}
