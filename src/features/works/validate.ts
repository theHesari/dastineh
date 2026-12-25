import { toLatinDigits } from "@/lib/digits";
import { parseToman } from "@/lib/money";
import type { NewWork } from "@/types/work";

export type WorkErrors = Partial<Record<"photo" | "title" | "price" | "category", "required" | "invalid" | "type" | "size">>;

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
  if (Object.keys(errors).length) return { ok: false, errors } as const;
  const stock = Number(toLatinDigits(String(form.get("stock") ?? "")).trim() || 1);
  const work: NewWork = {
    title: title!, price: price!, category,
    description: text(form, "description", 2000), materials: text(form, "materials", 200), dimensions: text(form, "dimensions", 200),
    stock: Number.isSafeInteger(stock) && stock >= 0 ? stock : 1,
    occasions: form.getAll("occasion").map(String).filter((o) => terms.occasions.includes(o)),
    alt: text(form, "alt", 200),
  };
  return { ok: true, work } as const;
}
