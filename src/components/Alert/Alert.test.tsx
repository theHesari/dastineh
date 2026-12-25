import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { violations } from "@/test/axe";
import { EmptyState } from "../EmptyState/EmptyState";
import { Steps } from "../Steps/Steps";
import { Verse } from "../Verse/Verse";
import { Alert } from "./Alert";

it.each([["success", "status"], ["warning", "status"], ["error", "alert"]] as const)("%s alert has an icon and role %s", (tone, role) => {
  const { container } = render(<Alert tone={tone} title="عنوان" />);
  expect(screen.getByRole(role)).toHaveTextContent("عنوان");
  expect(container.querySelector("svg")).toBeInTheDocument();
});

it("renders steps as an ordered list", () => {
  render(<Steps items={["یک", "دو", "سه"]} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
});

it("credits the poet and passes axe", async () => {
  const { container } = render(
    <>
      <Verse text="دست از طلب ندارم" poet="حافظ" mode="hero" />
      <EmptyState text="چیزی پیدا نکردیم." />
    </>,
  );
  expect(container.querySelector("cite")).toHaveTextContent("حافظ");
  expect(await violations(container)).toEqual([]);
});
