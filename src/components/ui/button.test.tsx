import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Button } from "./button";

it("defaults to a primary type=button in the side's accent, 48px, 6px corners", () => {
  render(<Button>انتشار</Button>);
  const b = screen.getByRole("button", { name: "انتشار" });
  expect(b).toHaveAttribute("type", "button");
  expect(b).toHaveAttribute("data-variant", "primary");
  expect(b).toHaveClass("bg-primary", "text-primary-foreground", "hover:bg-primary-dark", "min-h-12", "rounded-button", "px-8", "sm:min-w-40", "max-sm:w-full");
});

it.each([
  ["secondary", ["border-dust", "bg-paper", "text-ink", "hover:border-ink", "px-8"]],
  ["text", ["text-ink", "hover:underline", "px-2"]],
  ["artist", ["bg-indigo", "hover:bg-indigo-dark", "max-sm:w-full"]],
] as const)("%s variant", (variant, classes) => {
  render(<Button variant={variant}>ذخیره</Button>);
  const b = screen.getByRole("button");
  expect(b).toHaveClass(...classes);
  if (variant !== "artist") expect(b).not.toHaveClass("max-sm:w-full"); // only filled buttons go full width on phones
});

it("a link keeps the look (asChild) and the caller's class wins conflicts", () => {
  render(<Button asChild variant="secondary" className="px-6"><a href="/sell">فروش</a></Button>);
  const a = screen.getByRole("link", { name: "فروش" });
  expect(a).not.toHaveAttribute("type");
  expect(a).toHaveClass("px-6", "border-dust");
  expect(a).not.toHaveClass("px-8");
});

it("icon size is a 48px square without the label padding", () => {
  render(<Button variant="text" size="icon" aria-label="بستن">×</Button>);
  const b = screen.getByRole("button", { name: "بستن" });
  expect(b).toHaveClass("size-12");
  expect(b).not.toHaveClass("px-2");
});
