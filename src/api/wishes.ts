import "server-only";
import { sql } from "@/db/client";
import type { Wish } from "@/types/wish";

export const WISHES_PER_DAY = 5;

// F-02.R13: at most five requests per person a day; the requester id is an anonymous cookie.
export async function saveWish(requester: string, wish: Wish): Promise<"saved" | "limited"> {
  const rows = await sql`insert into wishes (body, phone, requester)
    select ${wish.body}, ${wish.phone}, ${requester}
    where (select count(*) from wishes where requester = ${requester} and created_at > now() - interval '1 day') < ${WISHES_PER_DAY}
    returning id`;
  return rows.length ? "saved" : "limited";
}

export type OpenWish = { id: number; body: string; phone: string | null; createdAt: Date };

export async function listOpenWishes(): Promise<OpenWish[]> {
  return [...(await sql<OpenWish[]>`select id, body, phone, created_at "createdAt" from wishes where done_at is null order by created_at desc limit 200`)];
}

export async function closeWish(id: number): Promise<void> {
  await sql`update wishes set done_at = now() where id = ${id} and done_at is null`;
}
