import "server-only";
import { sql } from "@/db/client";
import type { About } from "@/types/about";
import type { ArtistDetail } from "@/types/listing";
import { toListing, type WorkRow } from "./rows";

export async function getArtist(id: string): Promise<ArtistDetail | null> {
  const rows = await sql<(WorkRow & { bio: string | null })[]>`select a.id artist_id, a.name artist_name, a.craft, a.city,
    a.verified, a.signature_url, a.photo_url, a.bio, w.id, w.title, w.price, w.image_url, w.image_alt, w.placeholder_icon
    from artists a left join works w on w.artist_id = a.id and w.hidden_at is null where a.id = ${id} order by w.published_at desc`;
  if (!rows.length) return null;
  const { artist } = toListing(rows[0]);
  return { ...artist, bio: rows[0].bio, works: rows.filter((r) => r.id).map(toListing) };
}

// F-11: a signed-in user who starts selling gets an artist profile (craft and city come later).
export async function ensureArtist(user: { id: string; name: string }): Promise<string> {
  const [row] = await sql<{ id: string }[]>`insert into artists (id, user_id, name) values (${user.id}, ${user.id}, ${user.name})
    on conflict (user_id) do update set user_id = excluded.user_id returning id, (xmax = 0) created`;
  // A new artist starts on Studio from today (F-17.R1); the plan history drives subscription income.
  if ((row as { created?: boolean }).created) await sql`insert into plan_changes (artist_id, plan) values (${row.id}, 'studio')`;
  return row.id;
}

// The artist's own view: includes works the team hid, flagged so the dashboard can say so (F-12).
export async function getArtistForUser(userId: string): Promise<ArtistDetail | null> {
  const [row] = await sql<{ id: string }[]>`select id from artists where user_id = ${userId}`;
  if (!row) return null;
  const artist = await getArtist(row.id);
  if (!artist) return null;
  const hidden = await sql<(WorkRow & { bio: string | null })[]>`select a.id artist_id, a.name artist_name, a.craft, a.city, a.verified,
    a.signature_url, a.photo_url, w.id, w.title, w.price, w.image_url, w.image_alt, w.placeholder_icon
    from works w join artists a on a.id = w.artist_id where a.id = ${row.id} and w.hidden_at is not null order by w.published_at desc`;
  return { ...artist, works: [...artist.works, ...hidden.map((r) => ({ ...toListing(r), hidden: true }))] };
}

// The signed-in artist's own story, for the about step and the dashboard (F-11.R14).
export async function getOwnAbout(userId: string): Promise<{ id: string; craft: string | null; city: string | null; bio: string | null } | null> {
  const [row] = await sql<{ id: string; craft: string | null; city: string | null; bio: string | null }[]>`
    select id, craft, city, bio from artists where user_id = ${userId}`;
  return row ?? null;
}

// Scoped by the session's user id: an artist can only ever change their own profile.
export async function saveAbout(userId: string, about: About): Promise<boolean> {
  const rows = await sql`update artists set craft = ${about.craft}, city = ${about.city}, bio = ${about.bio} where user_id = ${userId} returning id`;
  return rows.length === 1;
}
