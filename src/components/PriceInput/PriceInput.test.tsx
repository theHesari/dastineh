import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { copy } from "@/copy";
import { PriceInput } from "./PriceInput";

it("parses Persian digits and formats on blur", async () => {
  const onChange = vi.fn();
  render(<PriceInput id="p" onChange={onChange} />);
  const input = screen.getByLabelText(copy.artist.form.price);
  await userEvent.type(input, "۴۸۰۰۰۰");
  await userEvent.tab();
  expect(input).toHaveValue("۴۸۰٬۰۰۰");
  expect(onChange).toHaveBeenLastCalledWith(480000);
});

it("shows the price error for words", async () => {
  const onChange = vi.fn();
  render(<PriceInput id="p" onChange={onChange} />);
  await userEvent.type(screen.getByLabelText(copy.artist.form.price), "چهارصد");
  await userEvent.tab();
  expect(screen.getByText(copy.artist.form.priceError)).toBeInTheDocument();
  expect(onChange).toHaveBeenLastCalledWith(null);
});
