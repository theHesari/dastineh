import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { LinkChips } from "./LinkChips";

it("marks the selected chip with a check icon, not colour alone (F-05.R9)", () => {
  render(<LinkChips id="o" label="مناسبت‌ها" chips={[{ name: "یلدا", href: "/a", current: true }, { name: "نوروز", href: "/b" }]} />);
  const current = screen.getByRole("link", { name: "یلدا" });
  expect(current).toHaveAttribute("aria-current", "true");
  expect(current.querySelector("svg")).not.toBeNull();
  expect(screen.getByRole("link", { name: "نوروز" }).querySelector("svg")).toBeNull();
});
