import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { copy } from "@/copy";
import { ArtistProfile } from "./ArtistProfile";

it("suggests a next step when an artist has no works yet", () => {
  render(<ArtistProfile artist={{ id: "a", name: "سارا", craft: "زرگر", city: "اصفهان", verified: false, bio: null, works: [] }} />);
  expect(screen.getByText(copy.common.artist.noWorks("سارا"))).toBeInTheDocument();
  expect(screen.getByRole("link", { name: copy.common.artist.browseAll })).toHaveAttribute("href", "/shop");
});
