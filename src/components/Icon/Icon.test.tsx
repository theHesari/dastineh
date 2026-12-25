import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { Icon } from "./Icon";

it("renders a decorative svg", () => {
  const { container } = render(<Icon name="search" />);
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});
