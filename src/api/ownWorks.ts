import "server-only";
import { sql } from "@/db/client";
import type { NewWork } from "@/types/work";
import { searchCols } from "./profile";

// An artist's own work as the edit form needs it (F-12.R24). Always scoped by the session's user: another artist's
// work, a removed one, or an unknown id is simply null (the page answers «not found»).
export type OwnWork = NewWork & { id: string; imageUrl: string | null; hidden: boolean };

const owned = (userId: string, workId: string) =>
  sql`w.id = ${workId} and w.removed_at is null and w.artist_id = (select id from artists where user_id = ${userId})`;

export async function getOwnWork(userId: string, workId: string): Promise<OwnWork | null> {
  const [w] = await sql<(Omit<OwnWork, "occasions">)[]>`select w.id, w.title, w.price, w.category_slug category, w.description,
    w.materials, w.dimensions, w.stock, w.image_alt alt, w.image_url "imageUrl", w.hidden_at is not null hidden
    from works w where ${owned(userId, workId)}`;
  if (!w) return null;
  const occasions = await sql<{ slug: string }[]>`select occasion_slug slug from work_occasions where work_id = ${workId}`;
  return { ...w, occasions: occasions.map((o) => o.slug) };
}

// Same fields as createWork; the photo is replaced only when a new one is given. Returns false when not the owner's.
export async function updateWork(userId: string, workId: string, w: NewWork, imageUrl: string): Promise<boolean> {
  return sql.begin(async (tx) => {
    const [a] = await tx<{ name: string }[]>`select a.name from works w join artists a on a.id = w.artist_id where ${owned(userId, workId)}`;
    if (!a) return false;
    await tx`update works set ${sql({
      title: w.title, price: w.price, category_slug: w.category, description: w.description, materials: w.materials,
      dimensions: w.dimensions, stock: w.stock, image_url: imageUrl, image_alt: w.alt, ...searchCols(w.title, a.name),
    })} where id = ${workId}`;
    await tx`delete from work_occasions where work_id = ${workId}`;
    for (const o of w.occasions) await tx`insert into work_occasions ${sql({ work_id: workId, occasion_slug: o })}`;
    return true;
  });
}

// F-12.R24: removal keeps the row, so order lines (order_items.work_id) and reports still point at it; buyers, the
// cart and checkout stop seeing it because hidden_at is set too.
export async function removeWork(userId: string, workId: string): Promise<boolean> {
  const rows = await sql`update works w set removed_at = now(), hidden_at = coalesce(hidden_at, now())
    where ${owned(userId, workId)} returning id`;
  return rows.length === 1;
}
