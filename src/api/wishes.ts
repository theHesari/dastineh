import "server-only";
import { sql } from "@/db/client";
import type { Wish } from "@/types/wish";

export const WISHES_PER_DAY = 5;

// F-02.R13, F-03.R14: at most five requests or questions per person a day; the requester id is an anonymous cookie.
export async function saveWish(requester: string, wish: Wish): Promise<"saved" | "limited"> {
  const rows = await sql`insert into wishes (kind, body, phone, requester)
    select ${wish.kind}, ${wish.body}, ${wish.phone}, ${requester}
    where (select count(*) from wishes where requester = ${requester} and created_at > now() - interval '1 day') < ${WISHES_PER_DAY}
    returning id`;
  return rows.length ? "saved" : "limited";
}

export type OpenWish = { id: number; kind: Wish["kind"]; body: string; phone: string | null; createdAt: Date };

export async function listOpenWishes(): Promise<OpenWish[]> {
  return [...(await sql<OpenWish[]>`select id, kind, body, phone, created_at "createdAt" from wishes where done_at is null order by created_at desc limit 200`)];
}

// F-21.R17: the team closes a message with a short note of what it did (e.g. the result of the call).
export async function closeWish(id: number, reply: string | null = null, actorId: string | null = null): Promise<void> {
  await sql`update wishes set done_at = now(), reply = ${reply}, done_by = ${actorId} where id = ${id} and done_at is null`;
}

export type ClosedWish = OpenWish & { reply: string | null; by: string | null; doneAt: Date };

export async function listClosedWishes(): Promise<ClosedWish[]> {
  return [...(await sql<ClosedWish[]>`select w.id, w.kind, w.body, w.phone, w.created_at "createdAt", w.reply, u.name "by", w.done_at "doneAt"
    from wishes w left join users u on u.id = w.done_by where w.done_at is not null order by w.done_at desc limit 200`)];
}
