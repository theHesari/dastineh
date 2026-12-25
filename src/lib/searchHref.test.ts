import { expect, it } from "vitest";
import { searchHref } from "./searchHref";

it("toggles a filter, keeps the others and resets the page", () => {
  expect(searchHref({ q: "کاسه", page: "3" }, { occasion: "yalda" })).toBe("/search?q=%DA%A9%D8%A7%D8%B3%D9%87&occasion=yalda");
  expect(searchHref({ occasion: "yalda", category: "decor" }, { occasion: "yalda" })).toBe("/search?category=decor");
});

it("sets a page without dropping filters", () => {
  expect(searchHref({ category: "decor" }, { page: "2" }, false)).toBe("/search?category=decor&page=2");
});
