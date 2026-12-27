import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { copy } from "@/copy";
import type { Listing } from "@/types/listing";
import { ProductList } from "./ProductList";

const artist = { id: "a", name: "مریم", craft: "", city: "", verified: false };
const works = (n: number): Listing[] => Array.from({ length: n }, (_, i) => ({ id: `w${i}`, title: `کار ${i}`, price: 1000, artist }));
const cards = () => screen.getAllByRole("link").length;

it("shows a few rows, then adds the next in place and says so (F-05.R16)", async () => {
  render(<ProductList works={works(8)} rows={3} />);
  expect(cards()).toBe(3);
  await userEvent.click(screen.getByRole("button", { name: copy.common.loadMore }));
  expect(cards()).toBe(6);
  expect(screen.getByText(copy.common.shownMore("۳"))).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: copy.common.loadMore }));
  expect(cards()).toBe(8);
  expect(screen.queryByRole("button", { name: copy.common.loadMore })).toBeNull(); // no button, no fade at the end
});

it("asks the server for more once the loaded works run out", async () => {
  const onLoadMore = vi.fn();
  render(<ProductList works={works(2)} rows={2} hasMoreRemote onLoadMore={onLoadMore} />);
  await userEvent.click(screen.getByRole("button", { name: copy.common.loadMore }));
  expect(onLoadMore).toHaveBeenCalledOnce();
});
