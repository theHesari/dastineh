import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ChipGroup } from "./ChipGroup";

it("toggles chips and names the group", async () => {
  const onToggle = vi.fn();
  render(<ChipGroup label="مناسبت‌ها" items={["یلدا", "نوروز"]} selected={["نوروز"]} onToggle={onToggle} />);
  expect(screen.getByRole("group", { name: "مناسبت‌ها" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "نوروز" })).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(screen.getByRole("button", { name: "یلدا" }));
  expect(onToggle).toHaveBeenCalledWith("یلدا");
});

it("shows its label as visible text tied to the group", () => {
  render(<ChipGroup label="نوع کار" items={["زیورآلات"]} />);
  const label = screen.getByText("نوع کار");
  expect(screen.getByRole("group", { name: "نوع کار" })).toHaveAttribute("aria-labelledby", label.id);
});
