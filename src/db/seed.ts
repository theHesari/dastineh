import type { Sql } from "postgres";
import { normalizeFa } from "@/lib/normalize";
import { listings } from "@/fixtures/listings";

// Fictional sample catalog (from the approved UI kit).
const categories = [["decor", "دکور خانه"], ["jewelry", "زیورآلات"], ["kitchen", "ظرف و آشپزخانه"]];
const occasions = [["yalda", "یلدا"], ["nowruz", "نوروز"], ["gift", "هدیه"]];
const placement: Record<string, { category: string; occasions: string[] }> = {
  bowl: { category: "kitchen", occasions: ["yalda", "gift"] },
  earring: { category: "jewelry", occasions: ["gift", "nowruz"] },
  cloth: { category: "decor", occasions: ["yalda"] },
  candle: { category: "decor", occasions: ["yalda", "nowruz"] },
};

// Sample details for one work, to exercise the product page (F-06).
const details: Record<string, Record<string, string>> = {
  bowl: { description: "کاسه‌ای سفالی با لعاب فیروزه‌ای که در کارگاهی در لالجین ساخته و پخته شده است.", materials: "سفال، لعاب", dimensions: "قطر ۱۸ سانتی‌متر، ارتفاع ۸ سانتی‌متر" },
};

export const seed = async (sql: Sql) => {
  for (const [position, [slug, name]] of categories.entries()) await sql`insert into categories ${sql({ slug, name, position })}`;
  for (const [position, [slug, name]] of occasions.entries()) await sql`insert into occasions ${sql({ slug, name, position })}`;
  for (const [i, l] of listings.entries()) {
    const { id, name, craft, city, verified } = l.artist;
    await sql`insert into artists ${sql({ id, name, craft, city, verified })} on conflict do nothing`;
    const p = placement[l.id];
    await sql`insert into works ${sql({
      id: l.id, artist_id: id, title: l.title, price: l.price, category_slug: p.category,
      placeholder_icon: l.placeholderIcon ?? null, search_text: normalizeFa(`${l.title} ${name}`),
      search_compact: normalizeFa(`${l.title} ${name}`).replace(/ /g, ""),
      ...(details[l.id] ?? {}),
      published_at: new Date(Date.UTC(2026, 11, 20 + i)),
    })}`;
    for (const o of p.occasions) await sql`insert into work_occasions ${sql({ work_id: l.id, occasion_slug: o })}`;
  }
};
