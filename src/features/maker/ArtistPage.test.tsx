import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { copy } from "@/copy";
import { ArtistPage } from "./ArtistPage";

it("suggests a next step when an artist has no works yet", () => {
  render(<ArtistPage artist={{ id: "a", name: "سارا", craft: "زرگر", city: "اصفهان", verified: false, bio: null, works: [] }} />);
  expect(screen.getByText(copy.common.artist.noWorks("سارا"))).toBeInTheDocument();
  expect(screen.getByRole("link", { name: copy.common.artist.browseAll })).toHaveAttribute("href", "/shop");
});

it("lets buyers read the artist's story under its own heading, with a square portrait and a breadcrumb", () => {
  const bio = "از کودکی کنار چرخ پدرم بزرگ شدم.\n\nلعاب‌ها را خودم می‌سازم.";
  const { container } = render(<ArtistPage artist={{ id: "a", name: "مریم", craft: "سفالگر", city: "لالجین", verified: false, bio, works: [], photoUrl: "/samples/artists/maryam.webp" }} />);
  const about = screen.getByRole("region", { name: copy.about.heading("مریم") });
  expect(about).toHaveTextContent("لعاب‌ها را خودم می‌سازم.");
  expect(container.querySelector("header img")?.getAttribute("src")).toContain(encodeURIComponent("/samples/artists/maryam.webp"));
  const crumbs = screen.getByRole("navigation", { name: copy.common.breadcrumb });
  expect(crumbs).toHaveTextContent("مریم");
});
