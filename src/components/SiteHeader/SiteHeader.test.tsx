import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { copy } from "@/copy";
import { SectionLinks } from "./SectionLinks";
import { SiteHeader } from "./SiteHeader";

const nav = vi.hoisted(() => ({ path: "/search", query: "category=kitchen" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.path, useSearchParams: () => new URLSearchParams(nav.query) }));

const links = [
  { href: "/search?category=decor", label: "دکور خانه" },
  { href: "/search?category=kitchen", label: "ظرف و آشپزخانه" },
  { href: "/shop#occasions", label: "مناسبت‌ها", also: ["/occasions/", "/search?occasion"] },
];

it("marks the section the page is in, and an occasion page as «مناسبت‌ها»", () => {
  const { unmount } = render(<SectionLinks links={links} />);
  expect(screen.getByRole("link", { name: "ظرف و آشپزخانه" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "دکور خانه" })).not.toHaveAttribute("aria-current");
  unmount();
  nav.path = "/occasions/yalda";
  nav.query = "";
  render(<SectionLinks links={links} />);
  expect(screen.getByRole("link", { name: "مناسبت‌ها" })).toHaveAttribute("aria-current", "page");
});

it("has the seal and name at the start, search, basket and account at the end, and the quiet switch link", () => {
  render(<SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} nav={<SectionLinks links={links} />} />);
  expect(screen.getByRole("link", { name: copy.common.name })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: copy.common.nav.search })).toHaveAttribute("href", "/search");
  expect(screen.getByRole("link", { name: copy.common.nav.cart })).toHaveAttribute("href", "/cart");
  expect(screen.getByRole("navigation", { name: copy.common.nav.sections })).toContainElement(screen.getByRole("link", { name: copy.home.switchToSell }));
});

it("an artist header takes indigo; without a side there is no section row", () => {
  const { container, rerender } = render(<SiteHeader side="artist" nav={<span />} />);
  expect(container.querySelector("header")).toHaveClass("side-artist");
  rerender(<SiteHeader />);
  expect(screen.queryByRole("navigation", { name: copy.common.nav.sections })).toBeNull();
});
