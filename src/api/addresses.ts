import "server-only";
import { sql } from "@/db/client";
import type { Address, NewAddress } from "@/types/address";

export const MAX_ADDRESSES = 10;

type Row = { id: string; recipient: string; phone: string; province: string; city: string; street: string; postal_code: string };
const toAddress = ({ postal_code, ...r }: Row): Address => ({ ...r, postalCode: postal_code });

// Every query is scoped by user_id: an id from another account is simply not found (Review Focus 1).
export async function listAddresses(userId: string): Promise<Address[]> {
  const rows = await sql<Row[]>`select id, recipient, phone, province, city, street, postal_code from addresses
    where user_id = ${userId} order by created_at desc, id`;
  return rows.map(toAddress);
}

export async function getAddress(userId: string, id: string): Promise<Address | null> {
  const [row] = await sql<Row[]>`select id, recipient, phone, province, city, street, postal_code from addresses
    where user_id = ${userId} and id = ${id}`;
  return row ? toAddress(row) : null;
}

// The user row is locked so two quick submits can't pass the limit together.
export async function addAddress(userId: string, a: NewAddress): Promise<{ ok: true; id: string } | { ok: false; reason: "limit" }> {
  return sql.begin(async (tx) => {
    await tx`select 1 from users where id = ${userId} for update`;
    const [{ n }] = await tx<{ n: number }[]>`select count(*)::int n from addresses where user_id = ${userId}`;
    if (n >= MAX_ADDRESSES) return { ok: false, reason: "limit" } as const;
    const [{ id }] = await tx<{ id: string }[]>`insert into addresses (user_id, recipient, phone, province, city, street, postal_code)
      values (${userId}, ${a.recipient}, ${a.phone}, ${a.province}, ${a.city}, ${a.street}, ${a.postalCode}) returning id`;
    return { ok: true, id } as const;
  });
}

export async function deleteAddress(userId: string, id: string): Promise<boolean> {
  const rows = await sql`delete from addresses where user_id = ${userId} and id = ${id} returning id`;
  return rows.length > 0;
}
