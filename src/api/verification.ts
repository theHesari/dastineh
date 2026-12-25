import "server-only";
import { sql } from "@/db/client";

// F-13: optional verification by a sample piece; the badge (artists.verified) follows the status.
export type VerificationStatus = "requested" | "reviewing" | "approved" | "declined";
export type Verification = { status: VerificationStatus; reason: string | null; updatedAt: Date };

export async function getVerification(artistId: string): Promise<Verification | null> {
  const [v] = await sql<Verification[]>`select status, reason, updated_at "updatedAt" from verifications where artist_id = ${artistId}`;
  return v ?? null;
}

// Opens a request when there is none or the last one was declined; otherwise returns the current state.
export async function requestVerification(artistId: string): Promise<Verification> {
  const [v] = await sql<Verification[]>`insert into verifications (artist_id, status) values (${artistId}, 'requested')
    on conflict (artist_id) do update set status = 'requested', reason = null, updated_at = now()
      where verifications.status = 'declined'
    returning status, reason, updated_at "updatedAt"`;
  return v ?? (await getVerification(artistId))!;
}

// Team only (F-13.R5, F-18.R3). The row lock makes parallel decisions apply one after another.
export async function setVerification(artistId: string, status: VerificationStatus, reason?: string, teamUserId?: string) {
  await sql.begin(async (tx) => {
    await tx`select 1 from verifications where artist_id = ${artistId} for update`;
    await tx`insert into verifications (artist_id, status, reason, updated_by) values (${artistId}, ${status}, ${reason ?? null}, ${teamUserId ?? null})
      on conflict (artist_id) do update set status = excluded.status, reason = excluded.reason, updated_by = excluded.updated_by, updated_at = now()`;
    await tx`update artists set verified = ${status === "approved"} where id = ${artistId}`;
  });
}

export type VerificationRow = { artistId: string; artistName: string; status: VerificationStatus; reason: string | null; updatedAt: Date };

export const listVerifications = async (): Promise<VerificationRow[]> => [
  ...(await sql<VerificationRow[]>`select v.artist_id "artistId", a.name "artistName", v.status, v.reason, v.updated_at "updatedAt"
    from verifications v join artists a on a.id = v.artist_id order by v.updated_at desc`),
];
