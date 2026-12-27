import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { copy } from "@/copy";
import { ArtistProfile } from "./ArtistProfile";

it("suggests a next step when an artist has no works yet", () => {
  render(<ArtistProfile artist={{ id: "a", name: "سارا", craft: "زرگر", city: "اصفهان", verified: false, bio: null, works: [] }} />);
  expect(screen.getByText(copy.common.artist.noWorks("سارا"))).toBeInTheDocument();
  expect(screen.getByRole("link", { name: copy.common.artist.browseAll })).toHaveAttribute("href", "/shop");
});

it("puts the first line of the story beside the photo and the rest under its own heading (F-07)", () => {
  const bio = "از کودکی کنار چرخ پدرم بزرگ شدم.\n\nلعاب‌ها را خودم می‌سازم.";
  const { container } = render(<ArtistProfile artist={{ id: "a", name: "مریم", craft: "سفالگر", city: "لالجین", verified: false, bio, works: [], photoUrl: "/samples/artists/maryam.webp" }} />);
  expect(screen.getByRole("heading", { level: 1, name: "مریم" })).toBeInTheDocument();
  expect(screen.getByText("«از کودکی کنار چرخ پدرم بزرگ شدم.»")).toBeInTheDocument();
  const story = screen.getByRole("region", { name: copy.about.profile.story("مریم") });
  expect(story).toHaveTextContent("لعاب‌ها را خودم می‌سازم.");
  expect(story).not.toHaveTextContent("از کودکی");
  expect(container.querySelector("figure img")?.getAttribute("src")).toContain(encodeURIComponent("/samples/artists/maryam.webp"));
});
