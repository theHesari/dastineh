import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Logo } from "./Logo";

it("shows the wordmark and the seal", () => {
  const { container } = render(<Logo />);
  expect(screen.getByText("دستینه")).toBeInTheDocument();
  expect(container.querySelectorAll("svg")).toHaveLength(1);
});

it("supports the paper tone", () => {
  const { container } = render(<Logo tone="paper" />);
  expect(container.firstChild).toHaveClass("paper");
});
