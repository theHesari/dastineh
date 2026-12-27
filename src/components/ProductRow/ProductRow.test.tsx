import { render, screen } from "@testing-library/react";
import { beforeAll, expect, it } from "vitest";
import { DirectionProvider } from "@/components/ui/direction";
import type { Artist, Listing } from "@/types/listing";
import { violations } from "@/test/axe";
import { ProductRow } from "./ProductRow";

// jsdom has no layout: embla needs these to start (it then measures zero widths, so no arrows show).
beforeAll(() => {
  class Observer { observe() {} unobserve() {} disconnect() {} }
  Object.assign(window, { ResizeObserver: Observer, IntersectionObserver: Observer });
  window.matchMedia = (query: string) => ({ matches: false, media: query, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
});

const artist: Artist = { id: "a", name: "مریم احمدی", craft: "سفالگر", city: "لالجین", verified: false };
const works: Listing[] = ["کاسه", "کوزه", "بشقاب"].map((title, i) => ({ id: `w${i}`, title, price: 100000, artist }));

it("is a region named by its title, one linked card per work, «بیشتر» at the title's end", async () => {
  const { container } = render(
    <DirectionProvider dir="rtl"><ProductRow id="new" title="تازه‌ها" more={{ href: "/search", label: "بیشتر ببینید" }} works={works} /></DirectionProvider>,
  );
  const region = screen.getByRole("region", { name: "تازه‌ها" });
  expect(region).toHaveAttribute("aria-roledescription", "carousel");
  expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/search", "/works/w0", "/works/w1", "/works/w2"]);
  expect(await violations(container)).toEqual([]);
});
