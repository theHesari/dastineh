import { toLatinDigits } from "@/lib/digits";
import { parseToman } from "@/lib/money";
import type { NewWork } from "@/types/work";

export type WorkErrors = Partial<Record<"photo" | "title" | "price" | "category" | "stock", "required" | "invalid" | "type" | "size">>;

const text = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max) || null;

// F-11.R4–R5: required photo (checked by the action), title, price, category; everything else optional.
export function validateWork(form: FormData, terms: { categories: string[]; occasions: string[] }) {
  const errors: WorkErrors = {};
  const title = text(form, "title", 120);
  const price = parseToman(String(form.get("price") ?? ""));
  const category = String(form.get("category") ?? "");
  if (!title) errors.title = "required";
  if (price === null) errors.price = "invalid";
  if (!terms.categories.includes(category)) errors.category = "required";
  // F-11.R20: empty means one piece; anything else must be a whole number 0–999, or the artist is told.
  const rawStock = toLatinDigits(String(form.get("stock") ?? "")).trim();
  const stock = rawStock ? Number(rawStock) : 1;
  if (!/^\d{1,3}$/.test(rawStock || "1")) errors.stock = "invalid";
  if (Object.keys(errors).length) return { ok: false, errors } as const;
  const work: NewWork = {
    title: title!, price: price!, category,
    description: text(form, "description", 2000), materials: text(form, "materials", 200), dimensions: text(form, "dimensions", 200),
    stock,
    occasions: form.getAll("occasion").map(String).filter((o) => terms.occasions.includes(o)),
    alt: text(form, "alt", 200),
  };
  return { ok: true, work } as const;
}
