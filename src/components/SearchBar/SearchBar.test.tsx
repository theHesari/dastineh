import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { SearchBar } from "./SearchBar";

it("submits the trimmed query and ignores empty input", async () => {
  const onSearch = vi.fn();
  render(<SearchBar id="q" onSearch={onSearch} />);
  const box = screen.getByRole("searchbox");
  await userEvent.type(box, "{Enter}");
  expect(onSearch).not.toHaveBeenCalled();
  await userEvent.type(box, "  کاسه  {Enter}");
  expect(onSearch).toHaveBeenCalledWith("کاسه");
});
