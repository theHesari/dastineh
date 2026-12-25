import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { copy } from "@/copy";
import { ErrorNotice } from "./ErrorNotice";

it("F-20.R2: explains calmly, offers try-again and a way home, no verse", async () => {
  const retry = vi.fn();
  const { container } = render(<ErrorNotice retry={retry} />);
  expect(screen.getByRole("heading", { name: copy.common.error.title })).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: copy.cart.retry }));
  expect(retry).toHaveBeenCalled();
  expect(screen.getByRole("link", { name: copy.common.notFound.home })).toHaveAttribute("href", "/");
  expect(container.querySelector("blockquote")).toBeNull();
});
