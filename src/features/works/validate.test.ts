import { expect, it } from "vitest";
import { validateWork } from "./validate";

const terms = { categories: ["decor", "kitchen"], occasions: ["yalda", "gift"] };
const form = (fields: Record<string, string | string[]>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) [v].flat().forEach((x) => f.append(k, x));
  return f;
};

it("requires title, price and category, and reports each field", () => {
  const r = validateWork(form({ title: " ", price: "چهارصد", category: "spam" }), terms);
  expect(r.ok).toBe(false);
  if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["category", "price", "title"]);
});

it("accepts the required fields and keeps valid optional ones", () => {
  const r = validateWork(
    form({ title: "کاسه", price: "۴۸۰٬۰۰۰", category: "kitchen", materials: "سفال", stock: "۳", occasion: ["yalda", "hack"] }),
    terms,
  );
  expect(r).toEqual({
    ok: true,
    work: { title: "کاسه", price: 480000, category: "kitchen", description: null, materials: "سفال", dimensions: null, stock: 3, occasions: ["yalda"], alt: null },
  });
});
