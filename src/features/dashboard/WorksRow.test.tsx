import { render, screen } from "@testing-library/react";
import { beforeAll, expect, it } from "vitest";
import { DirectionProvider } from "@/components/ui/direction";
import { copy } from "@/copy";
import { violations } from "@/test/axe";
import type { Artist, Listing } from "@/types/listing";
import { OrdersBox } from "./OrdersBox";
import { WorksRow } from "./WorksRow";

// jsdom has no layout: embla needs these to start.
beforeAll(() => {
  class Observer { observe() {} unobserve() {} disconnect() {} }
  Object.assign(window, { ResizeObserver: Observer, IntersectionObserver: Observer });
  window.matchMedia = (query: string) => ({ matches: false, media: query, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
});

const artist: Artist = { id: "a", name: "مریم احمدی", craft: "سفالگر", city: "لالجین", verified: false };
const works: Listing[] = ["کاسه", "کوزه"].map((title, i) => ({ id: `w${i}`, title, price: 100000, artist }));
const d = copy.dashboard;

it("shows the artist's works as a sliding row, each card with its «ویرایش» (F-12.R24)", async () => {
  const { container } = render(<DirectionProvider dir="rtl"><WorksRow works={works} /></DirectionProvider>);
  expect(screen.getByRole("region", { name: d.myWorks })).toHaveAttribute("aria-roledescription", "carousel");
  expect(screen.getByRole("link", { name: d.editWorkOf("کوزه") })).toHaveAttribute("href", "/dashboard/works/w1/edit");
  expect(await violations(container)).toEqual([]);
});

const order = (id: number) => ({ id, status: "paid" as const, total: 1000, date: "۱ دی", titles: ["کاسه"] });

it("lists up to four orders plainly; more scroll inside a named box with a column head (DESIGN-SYSTEM §10)", () => {
  const { unmount } = render(<OrdersBox orders={[1, 2, 3, 4].map(order)} />);
  expect(screen.queryByRole("region")).toBeNull();
  unmount();
  render(<OrdersBox orders={[1, 2, 3, 4, 5].map(order)} />);
  const box = screen.getByRole("region", { name: d.ordersBox });
  expect(box).toHaveAttribute("tabindex", "0");
  expect(box.querySelectorAll("li")).toHaveLength(5);
  expect(box.firstElementChild).toHaveAttribute("aria-hidden", "true");
});
