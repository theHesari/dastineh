import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Field } from "./Field";

it("links the error to the input and marks it invalid", () => {
  render(<Field id="t" label="عنوان" error="خطا"><input id="t" /></Field>);
  const input = screen.getByLabelText("عنوان");
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription("خطا");
});

it("announces its error to screen readers when it appears (F-10, F-09)", () => {
  render(<Field id="p" label="کد پستی" error="کد پستی باید ۱۰ رقم باشد."><input id="p" /></Field>);
  expect(screen.getByRole("alert")).toHaveTextContent("کد پستی باید ۱۰ رقم باشد.");
});
