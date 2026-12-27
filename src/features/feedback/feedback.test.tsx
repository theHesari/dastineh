import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { violations } from "@/test/axe";
import { confirmAction, useConfirmStore } from "./confirm";
import { FeedbackHost } from "./FeedbackHost";
import { toast } from "./toast";

afterEach(() => { useConfirmStore.setState({ request: null }); vi.useRealTimers(); });

it("shows a toast in a polite live region and hides it after 4 s", () => {
  vi.useFakeTimers();
  const { container } = render(<FeedbackHost />);
  act(() => { toast("به سبد اضافه شد."); vi.advanceTimersByTime(10); }); // sonner adds it on the next tick
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent("به سبد اضافه شد.");
  expect(status.closest("[aria-live=polite]")).not.toBeNull();
  act(() => vi.advanceTimersByTime(4100));
  act(() => vi.advanceTimersByTime(500)); // the exit, then it leaves the page
  expect(screen.queryByRole("status")).toBeNull();
  expect(container.ownerDocument.body).not.toHaveTextContent("به سبد اضافه شد.");
});

it("confirm resolves true on the confirm button and false on cancel", async () => {
  render(<FeedbackHost />);
  let yes!: Promise<boolean>;
  act(() => { yes = confirmAction({ title: "حذف شود؟", confirm: "حذف" }); });
  expect(screen.getByRole("alertdialog", { name: "حذف شود؟" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "حذف" }));
  await expect(yes).resolves.toBe(true);
  let no!: Promise<boolean>;
  act(() => { no = confirmAction({ title: "حذف شود؟", confirm: "حذف" }); });
  fireEvent.click(screen.getByRole("button", { name: "انصراف" }));
  await expect(no).resolves.toBe(false);
  expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
});

it("a second request cancels the first (never two dialogs)", async () => {
  render(<FeedbackHost />);
  let first!: Promise<boolean>;
  act(() => { first = confirmAction({ title: "یک", confirm: "بله" }); confirmAction({ title: "دو", confirm: "بله" }); });
  await expect(first).resolves.toBe(false);
  expect(screen.getAllByRole("alertdialog")).toHaveLength(1);
});

it("dialog passes axe", async () => {
  const { container } = render(<FeedbackHost />);
  act(() => { confirmAction({ title: "پرداخت؟", body: "جمع کل: ۱۰۰ تومان", confirm: "پرداخت" }); });
  expect(await violations(container)).toEqual([]);
});
