import "server-only";
import { createHash, randomBytes, randomInt } from "node:crypto";
import { sql } from "@/db/client";
import { toLatinDigits } from "@/lib/digits";
import { normalizePhone } from "@/lib/phone";

const CODE_TTL = "2 minutes";
const MAX_TRIES = 5;
const SESSION_DAYS = 30;
const hash = (s: string) => createHash("sha256").update(s).digest("hex");

// F-10.R5: the code is shown on screen only in development with DEV_OTP=on; never in production.
const devOtp = () => process.env.DEV_OTP === "on" && process.env.NODE_ENV !== "production";

export type User = { id: string; phone: string; name: string };

export async function requestCode(input: string, ip: string) {
  const phone = normalizePhone(input);
  if (!phone) return { ok: false, reason: "phone" } as const;
  const [{ byPhone, byIp }] = await sql`select
    (select count(*)::int from otp_codes where phone = ${phone} and created_at > now() - interval '10 minutes') "byPhone",
    (select count(*)::int from otp_codes where ip = ${ip} and created_at > now() - interval '1 hour') "byIp"`;
  if (byPhone >= 3 || byIp >= 10) return { ok: false, reason: "rate" } as const;
  const code = String(randomInt(0, 100_000)).padStart(5, "0");
  await sql`update otp_codes set consumed = true where phone = ${phone} and not consumed`;
  await sql`insert into otp_codes (phone, code_hash, ip, expires_at)
    values (${phone}, ${hash(`${phone}:${code}`)}, ${ip}, now() + ${CODE_TTL}::interval)`;
  return devOtp() ? ({ ok: true, devCode: code } as const) : ({ ok: true } as const);
}

export async function verifyCode(input: string, rawCode: string, name?: string) {
  const phone = normalizePhone(input) ?? "";
  const code = toLatinDigits(rawCode).trim();
  const [otp] = await sql`select id, code_hash, attempts, expires_at < now() expired from otp_codes
    where phone = ${phone} and not consumed order by created_at desc limit 1`;
  if (!otp || otp.expired) return { ok: false, reason: "expired" } as const;
  if (otp.attempts >= MAX_TRIES) return { ok: false, reason: "tries" } as const;
  if (otp.code_hash !== hash(`${phone}:${code}`)) {
    await sql`update otp_codes set attempts = attempts + 1 where id = ${otp.id}`;
    return { ok: false, reason: "wrong" } as const;
  }
  const [existing] = await sql<User[]>`select id, phone, name from users where phone = ${phone}`;
  const cleanName = name?.trim().slice(0, 60);
  if (!existing && !cleanName) return { ok: false, reason: "name" } as const;
  await sql`update otp_codes set consumed = true where id = ${otp.id}`;
  if (existing) return { ok: true, userId: existing.id, isNew: false } as const;
  const [user] = await sql<User[]>`insert into users (phone, name) values (${phone}, ${cleanName!}) returning id`;
  return { ok: true, userId: user.id, isNew: true } as const;
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  await sql`insert into sessions (token_hash, user_id, expires_at)
    values (${hash(token)}, ${userId}, now() + ${`${SESSION_DAYS} days`}::interval)`;
  return token;
}

export async function getUserBySession(token: string): Promise<User | null> {
  const [user] = await sql<User[]>`select u.id, u.phone, u.name from sessions s join users u on u.id = s.user_id
    where s.token_hash = ${hash(token)} and s.expires_at > now()`;
  return user ?? null;
}

export const deleteSession = (token: string) => sql`delete from sessions where token_hash = ${hash(token)}`;

export const userExists = async (input: string) => {
  const phone = normalizePhone(input);
  if (!phone) return false;
  const [row] = await sql`select 1 from users where phone = ${phone}`;
  return Boolean(row);
};
