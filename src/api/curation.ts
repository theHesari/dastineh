import "server-only";
import { sql } from "@/db/client";

// F-18.R5–R7: occasions (rename, order, on/off — never delete) and team-featured works (no paid placement).
export type OccasionItem = { slug: string; name: string; active: boolean; position: number };
export type CurationWork = { workId: string; title: string; artistName: string; featured: boolean };

export const listAllOccasions = async (): Promise<OccasionItem[]> => [
  ...(await sql<OccasionItem[]>`select slug, name, active, position from occasions order by position`),
];

// Rename and on/off are separate, so saving a name from an old screen never flips the switch back.
export async function renameOccasion(slug: string, name: string) {
  const clean = name.trim().slice(0, 40);
  if (clean) await sql`update occasions set name = ${clean} where slug = ${slug}`;
}

export const setOccasionActive = (slug: string, active: boolean) => sql`update occasions set active = ${active} where slug = ${slug}`;

// Swap with the neighbour above/below. The table lock serializes reorders (row locks in opposite order could deadlock).
export async function moveOccasion(slug: string, dir: "up" | "down") {
  await sql.begin(async (tx) => {
    await tx`lock table occasions in share row exclusive mode`;
    const [me] = await tx`select position from occasions where slug = ${slug}`;
    if (!me) return;
    const [other] = dir === "up"
      ? await tx`select slug, position from occasions where position < ${me.position} order by position desc limit 1`
      : await tx`select slug, position from occasions where position > ${me.position} order by position limit 1`;
    if (!other) return;
    await tx`update occasions set position = ${other.position} where slug = ${slug}`;
    await tx`update occasions set position = ${me.position} where slug = ${other.slug}`;
  });
}

export const listCurationWorks = async (): Promise<CurationWork[]> => [
  ...(await sql<CurationWork[]>`select w.id "workId", w.title, a.name "artistName", w.featured_at is not null featured
    from works w join artists a on a.id = w.artist_id where w.hidden_at is null
    order by w.featured_at desc nulls last, w.published_at desc`),
];

export const setFeatured = (workId: string, featured: boolean) =>
  sql`update works set featured_at = ${featured ? sql`coalesce(featured_at, now())` : null} where id = ${workId}`;
