import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { violations } from "@/test/axe";
import { Button, type ButtonVariant } from "./Button";

it("defaults to a primary button of type button", () => {
  render(<Button>انتشار</Button>);
  const b = screen.getByRole("button", { name: "انتشار" });
  expect(b).toHaveAttribute("type", "button");
  expect(b).toHaveAttribute("data-variant", "primary");
  expect(b).toHaveClass("bg-primary");
});

it("renders a link with the same style when href is given", () => {
  render(<Button href="/sell" variant="artist">فروش را شروع کنید</Button>);
  const a = screen.getByRole("link", { name: "فروش را شروع کنید" });
  expect(a).toHaveAttribute("href", "/sell");
  expect(a).toHaveAttribute("data-variant", "artist");
  expect(a).toHaveClass("bg-indigo");
});

it("supports disabled and an icon", () => {
  const { container } = render(<Button disabled icon="search">جستجو</Button>);
  expect(screen.getByRole("button")).toBeDisabled();
  expect(container.querySelector("svg")).toBeInTheDocument();
});

it("ghost buttons keep their icon after the label so it can turn on hover", () => {
  const { container } = render(<Button variant="ghost" icon="arrow">کارها را ببینید</Button>);
  const b = screen.getByRole("button");
  expect(b).toHaveAttribute("data-variant", "ghost");
  expect(b.lastElementChild?.tagName.toLowerCase()).toBe("svg");
  expect(container.querySelectorAll("svg")).toHaveLength(1);
});

it("secondary and the older outline names share one look", () => {
  render(<><Button variant="secondary">ذخیره</Button><Button variant="outline">بیشتر</Button></>);
  const save = screen.getByRole("button", { name: "ذخیره" });
  const more = screen.getByRole("button", { name: "بیشتر" });
  expect(more).toHaveAttribute("data-variant", "outline");
  expect(more.className).toBe(save.className);
});

it.each<ButtonVariant>(["primary", "secondary", "outline", "text", "artist", "artistOutline", "ghost", "ghostArtist"])("%s has no axe violations", async (v) => {
  const { container } = render(<Button variant={v}>انتشار</Button>);
  expect(await violations(container)).toEqual([]);
});
