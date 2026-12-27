import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { copy } from "@/copy";
import { violations } from "@/test/axe";
import { Breadcrumb } from "./Breadcrumb";

const items = [{ label: "خانه", href: "/shop" }, { label: "ظرف و آشپزخانه", href: "/search?category=kitchen" }, { label: "کاسه‌ی سفالی" }];

it("links every step but the last, which is the current page", async () => {
  const { container } = render(<Breadcrumb items={items} />);
  expect(screen.getByRole("navigation", { name: copy.common.breadcrumb })).toBeInTheDocument();
  expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/shop", "/search?category=kitchen"]);
  expect(screen.getByText("کاسه‌ی سفالی").closest("[aria-current]")).toHaveAttribute("aria-current", "page");
  expect(container.querySelectorAll("li[aria-hidden] svg")).toHaveLength(2);
  expect(await violations(container)).toEqual([]);
});
