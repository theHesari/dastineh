import { expect, it } from "vitest";
import { cleanSearchParams } from "./searchParams";

it("keeps the first value, drops blanks and NUL characters", () => {
  expect(cleanSearchParams({ q: [" کاسه ", "x"], occasion: "", category: "a\u0000b" })).toEqual({ q: "کاسه", category: "ab" });
});

it("accepts only a safe positive integer page", () => {
  expect(cleanSearchParams({ page: "1e20" })).toEqual({});
  expect(cleanSearchParams({ page: "Infinity" })).toEqual({});
  expect(cleanSearchParams({ page: "3" })).toEqual({ page: "3" });
});

it("caps the query length", () => {
  expect(cleanSearchParams({ q: "ک".repeat(500) }).q).toHaveLength(100);
});
