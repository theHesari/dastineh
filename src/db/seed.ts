import type { Sql } from "postgres";
import { normalizeFa } from "@/lib/normalize";
import { sampleArtists } from "./sample/artists";
import { sampleWorks } from "./sample/works";
import { seedBusiness } from "./seedBusiness";

// Fictional sample catalog for dev and tests; photos from Unsplash (public/samples/CREDITS.md).
const categories = [["decor", "دکور خانه"], ["jewelry", "زیورآلات"], ["kitchen", "ظرف و آشپزخانه"]];
const occasions = [["yalda", "یلدا"], ["nowruz", "نوروز"], ["gift", "هدیه"]];

export const seed = async (sql: Sql) => {
  for (const [position, [slug, name]] of categories.entries()) await sql`insert into categories ${sql({ slug, name, position })} on conflict do nothing`;
  for (const [position, [slug, name]] of occasions.entries()) await sql`insert into occasions ${sql({ slug, name, position })} on conflict do nothing`;
  for (const a of sampleArtists) {
    const row = { id: a.id, name: a.name, craft: a.craft, city: a.city, verified: a.verified, bio: a.bio, photo_url: a.photo && `/samples/artists/${a.photo}.webp` };
    await sql`insert into artists ${sql(row)} on conflict (id) do update set craft = excluded.craft, bio = excluded.bio, photo_url = excluded.photo_url`;
  }
  const names = new Map(sampleArtists.map((a) => [a.id, a.name]));
  for (const [i, w] of sampleWorks.entries()) {
    const text = normalizeFa(`${w.title} ${names.get(w.artist)}`);
    const row = {
      id: w.id, artist_id: w.artist, title: w.title, price: w.price, category_slug: w.category,
      image_url: `/samples/works/${w.photo}.webp`, image_alt: w.alt, search_text: text, search_compact: text.replace(/ /g, ""),
      description: w.description ?? null, materials: w.materials ?? null, dimensions: w.dimensions ?? null, stock: w.stock ?? 8,
      published_at: new Date(Date.UTC(2026, 11, 20, 0, i)), // the order the list gives, oldest first
    };
    await sql`insert into works ${sql(row)} on conflict (id) do update set title = excluded.title, image_url = excluded.image_url,
      image_alt = excluded.image_alt, description = excluded.description, materials = excluded.materials, stock = excluded.stock`;
    for (const o of w.occasions) await sql`insert into work_occasions ${sql({ work_id: w.id, occasion_slug: o })} on conflict do nothing`;
  }
  await seedBusiness(sql);
};
