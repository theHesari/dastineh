import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { copy } from "@/copy";
import type { Artist, Listing } from "@/types/listing";
import { ArtistCard } from "../ArtistCard/ArtistCard";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import { ProductCard } from "./ProductCard";

const artist: Artist = { id: "a", name: "مریم احمدی", craft: "سفالگر", city: "لالجین", verified: true };
const listing = (over: Partial<Listing> = {}): Listing => ({ id: "l", title: "کاسه‌ی سفالی", price: 480000, artist, ...over });

it("shows the badge only for verified artists", () => {
  const { rerender } = render(<ProductCard listing={listing()} href="#" />);
  // Cards show the verified icon after the name, named for screen readers (F-13.R14).
  expect(screen.getByRole("img", { name: copy.common.badge })).toBeInTheDocument();
  expect(screen.queryByText(copy.common.badge)).toBeNull();
  rerender(<ProductCard listing={listing({ artist: { ...artist, verified: false } })} href="#" />);
  expect(screen.queryByRole("img", { name: copy.common.badge })).toBeNull();
});

it("isolates the price and keeps long mixed-direction titles whole", () => {
  const title = "کاسه‌ی Studio K ".repeat(8).trim();
  render(<ProductCard listing={listing({ title })} href="#" />);
  const price = screen.getByText("۴۸۰٬۰۰۰");
  expect(price.tagName).toBe("BDI");
  expect(screen.getByText(title)).toHaveClass("line-clamp-2", "wrap-anywhere"); // two lines at most, breaks anywhere
  expect(screen.getByText(title)).not.toContainElement(price);
});

it("reveals what the badge means", async () => {
  render(<VerifiedBadge />);
  const toggle = screen.getByRole("button", { name: copy.common.badge });
  await userEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText(copy.common.badgeNote)).toBeVisible();
});

it("shows the name once when an artist has no drawn signature (no Nastaliq stand-in)", () => {
  const { container } = render(<ArtistCard artist={artist} />);
  expect(screen.getAllByText("مریم احمدی")).toHaveLength(1);
  expect(container.querySelector("img")).toBeNull();
});

it("isolates maker name and city so Latin names keep their order", () => {
  const latin = { ...artist, name: "Studio K", city: "Tehran" };
  const { container } = render(<ProductCard listing={listing({ artist: latin })} href="#" />);
  const isolated = [...container.querySelectorAll("bdi")].slice(0, 2).map((b) => b.textContent); // then the price
  expect(isolated).toEqual(["Studio K", "Tehran"]);
  const card = render(<ArtistCard artist={latin} />).container;
  expect([...card.querySelectorAll("bdi")].map((b) => b.textContent)).toEqual(["سفالگر", "Tehran"]);
});

it("leaves out the separator when an artist has no city yet", () => {
  render(<ProductCard listing={listing({ artist: { ...artist, city: "" } })} href="#" />);
  expect(screen.getByText("مریم احمدی").parentElement?.textContent).toBe("مریم احمدی");
});
