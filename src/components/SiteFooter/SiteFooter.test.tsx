import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { copy } from "@/copy";
import { violations } from "@/test/axe";
import { SiteFooter } from "./SiteFooter";

const columns = [
  { title: "خرید", links: [{ href: "/search?category=kitchen", label: "ظرف و آشپزخانه" }] },
  { title: "فروش", links: [{ href: "/sell", label: "فروش در دستینه" }] },
];

it("names each column and links its routes, under the seal and the tagline", async () => {
  const { container } = render(<SiteFooter columns={columns} />);
  expect(screen.getByRole("navigation", { name: "خرید" })).toContainElement(screen.getByRole("link", { name: "ظرف و آشپزخانه" }));
  expect(screen.getByRole("link", { name: "فروش در دستینه" })).toHaveAttribute("href", "/sell");
  expect(screen.getByRole("link", { name: copy.common.name })).toHaveAttribute("href", "/");
  expect(screen.getByText(copy.common.brandLine)).toBeInTheDocument();
  expect(await violations(container)).toEqual([]);
});
