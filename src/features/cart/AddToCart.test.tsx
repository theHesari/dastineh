import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import { copy } from "@/copy";
import { AddToCart } from "./AddToCart";
import { cart } from "./store";

beforeEach(() => act(() => cart.clear()));

it("never offers more than the stock left (F-06.R15)", async () => {
  render(<AddToCart workId="w" title="کاسه" stock={2} />);
  const more = screen.getByRole("button", { name: copy.cart.more("کاسه") });
  await userEvent.click(more);
  expect(more).toBeDisabled();
  await userEvent.click(screen.getByRole("button", { name: copy.common.buttons.addToCart }));
  expect(cart.read()).toEqual([{ id: "w", qty: 2 }]);
  expect(screen.getByRole("button", { name: copy.common.cart.allInBasket })).toBeDisabled();
});

it("a sold-out work cannot be added", () => {
  render(<AddToCart workId="w" title="کاسه" stock={0} />);
  expect(screen.getByRole("button", { name: copy.common.cart.soldOut })).toBeDisabled();
  expect(screen.queryByRole("group")).toBeNull();
});
