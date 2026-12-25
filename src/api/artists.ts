import "server-only";
import { sql } from "@/db/client";
import type { ArtistDetail } from "@/types/listing";
import { toListing, type WorkRow } from "./rows";

export async function getArtist(id: string): Promise<ArtistDetail | null> {
  const rows = await sql<(WorkRow & { bio: string | null })[]>`select a.id artist_id, a.name artist_name, a.craft, a.city,
    a.verified, a.signature_url, a.bio, w.id, w.title, w.price, w.image_url, w.placeholder_icon
    from artists a left join works w on w.artist_id = a.id where a.id = ${id} order by w.published_at desc`;
  if (!rows.length) return null;
  const { artist } = toListing(rows[0]);
  return { ...artist, bio: rows[0].bio, works: rows.filter((r) => r.id).map(toListing) };
}
