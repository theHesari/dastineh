import "server-only";
import { sql } from "@/db/client";

// F-18.R9: the Dastineh team is users with role = 'team' (granted by scripts/team-add.mts).
export async function isTeam(userId: string): Promise<boolean> {
  const [row] = await sql`select 1 from users where id = ${userId} and role = 'team'`;
  return Boolean(row);
}

export async function userIdByPhone(phone: string): Promise<string | null> {
  const [row] = await sql`select id from users where phone = ${phone}`;
  return row?.id ?? null;
}
