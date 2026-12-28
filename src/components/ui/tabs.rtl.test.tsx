import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { DirectionProvider } from "./direction";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

// Radix follows DirectionProvider: in RTL the next tab is to the LEFT, so ArrowLeft moves forward.
it("arrow keys follow the reading direction in RTL", async () => {
  const user = userEvent.setup();
  render(
    <DirectionProvider dir="rtl">
      <Tabs defaultValue="works">
        <TabsList>
          <TabsTrigger value="works">کارها</TabsTrigger>
          <TabsTrigger value="orders">سفارش‌ها</TabsTrigger>
        </TabsList>
        <TabsContent value="works">۱</TabsContent>
        <TabsContent value="orders">۲</TabsContent>
      </Tabs>
    </DirectionProvider>,
  );
  expect(screen.getByRole("tablist").closest("[dir]")).toHaveAttribute("dir", "rtl");
  await user.click(screen.getByRole("tab", { name: "کارها" }));
  await user.keyboard("{ArrowLeft}");
  const orders = screen.getByRole("tab", { name: "سفارش‌ها" });
  expect(orders).toHaveFocus();
  expect(orders).toHaveAttribute("data-state", "active");
  expect(orders).toHaveClass("data-active:border-ink");
});
