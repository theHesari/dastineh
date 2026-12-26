import "server-only";
import { sql } from "@/db/client";
import { normalizeFa } from "@/lib/normalize";
import type { NewWork } from "@/types/work";
import type { Listing, Term, WorkDetail } from "@/types/listing";
import { toListing, type WorkRow } from "./rows";

export const PAGE_SIZE = 24;

// LIKE pattern for a bound parameter; % _ \ in user text match literally.
const like = (t: string) => `%${t.replace(/[%_\\]/g, "\\$&")}%`;

export type WorkQuery = { q?: string; occasion?: string; category?: string; minPrice?: number; maxPrice?: number; page?: number };

const listingCols = sql`w.id, w.title, w.price, w.stock, w.image_url, w.image_alt, w.placeholder_icon, w.published_at,
  a.id artist_id, a.name artist_name, a.craft, a.city, a.verified, a.signature_url, a.photo_url`;

export async function searchWorks({ q, occasion, category, minPrice, maxPrice, page = 1 }: WorkQuery) {
  const terms = q ? normalizeFa(q).split(" ").filter(Boolean) : [];
  const where = sql`where w.hidden_at is null
    ${terms.reduce((acc, t) => sql`${acc} and (w.search_text like ${like(t)} or w.search_compact like ${like(t)})`, sql``)}
    ${occasion ? sql`and exists (select 1 from work_occasions o where o.work_id = w.id and o.occasion_slug = ${occasion})` : sql``}
    ${category ? sql`and w.category_slug = ${category}` : sql``}
    ${minPrice ? sql`and w.price >= ${minPrice}` : sql``}
    ${maxPrice ? sql`and w.price <= ${maxPrice}` : sql``}`;
  const [{ total }] = await sql<{ total: number }[]>`select count(*)::int total from works w ${where}`;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // Past the end (or junk) clamps to a real page, so the message matches what is shown.
  const current = Number.isSafeInteger(page) ? Math.min(pages, Math.max(1, page)) : 1;
  const rows = await sql<WorkRow[]>`select ${listingCols} from works w join artists a on a.id = w.artist_id ${where}
    order by w.published_at desc limit ${PAGE_SIZE} offset ${(current - 1) * PAGE_SIZE}`;
  return { works: rows.map(toListing), total, page: current, pages };
}

export async function listRecentWorks(limit: number): Promise<Listing[]> {
  // Team-featured works first (F-18.R6), then newest.
  const rows = await sql<WorkRow[]>`select ${listingCols} from works w join artists a on a.id = w.artist_id
    where w.hidden_at is null order by w.featured_at desc nulls last, w.published_at desc limit ${limit}`;
  return rows.map(toListing);
}

export async function getWorksByIds(ids: string[]): Promise<Listing[]> {
  if (!ids.length) return [];
  const rows = await sql<WorkRow[]>`select ${listingCols} from works w join artists a on a.id = w.artist_id where w.id in ${sql(ids)} and w.hidden_at is null`;
  return rows.map(toListing);
}

type DetailRow = WorkRow & { artist_bio: string | null; description: string | null; materials: string | null; dimensions: string | null; stock: number; category_slug: string; category_name: string };

export async function getWork(id: string): Promise<WorkDetail | null> {
  const [row] = await sql<DetailRow[]>`select ${listingCols}, a.bio artist_bio, w.description, w.materials, w.dimensions, w.stock,
    c.slug category_slug, c.name category_name
    from works w join artists a on a.id = w.artist_id join categories c on c.slug = w.category_slug where w.id = ${id} and w.hidden_at is null`;
  if (!row) return null;
  const occasions = await sql<Term[]>`select o.slug, o.name from work_occasions wo join occasions o on o.slug = wo.occasion_slug
    where wo.work_id = ${id} order by o.position`;
  return {
    ...toListing(row), description: row.description, materials: row.materials, dimensions: row.dimensions,
    stock: row.stock, artistBio: row.artist_bio, category: { slug: row.category_slug, name: row.category_name }, occasions: [...occasions],
  };
}

// F-11: publish immediately (Tech §6.1). The artist id comes from the session, never from the form.
export async function createWork(artistId: string, w: NewWork, imageUrl: string): Promise<string> {
  const [artist] = await sql<{ name: string }[]>`select name from artists where id = ${artistId}`;
  const searchText = normalizeFa(`${w.title} ${artist?.name ?? ""}`);
  const id = crypto.randomUUID();
  await sql.begin(async (tx) => {
    await tx`insert into works ${sql({
      id, artist_id: artistId, title: w.title, price: w.price, category_slug: w.category, description: w.description,
      materials: w.materials, dimensions: w.dimensions, stock: w.stock, image_url: imageUrl, image_alt: w.alt,
      search_text: searchText, search_compact: searchText.replace(/ /g, ""),
    })}`;
    for (const o of w.occasions) await tx`insert into work_occasions ${sql({ work_id: id, occasion_slug: o })}`;
  });
  return id;
}
