import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { UploadDrop } from "./UploadDrop";

it("passes chosen files to onFiles", async () => {
  const onFiles = vi.fn();
  render(<UploadDrop id="u" label="عکس کار" onFiles={onFiles} />);
  const file = new File(["x"], "bowl.png", { type: "image/png" });
  await userEvent.upload(screen.getByLabelText("عکس کار"), file);
  expect(onFiles).toHaveBeenCalledWith([file]);
});
