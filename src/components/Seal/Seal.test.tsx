import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Seal } from "./Seal";

it("is an image with a name when labelled", () => {
  render(<Seal label="دستینه" />);
  expect(screen.getByRole("img", { name: "دستینه" })).toBeInTheDocument();
});

it("is decorative without a label", () => {
  const { container } = render(<Seal />);
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});
