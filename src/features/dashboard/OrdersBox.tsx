import type { ComponentProps } from "react";
import { OrderList } from "@/components/OrderList/OrderList";
import { copy } from "@/copy";

type Orders = ComponentProps<typeof OrderList>["orders"];

// Up to four orders: the plain list. More (DESIGN-SYSTEM §10, kit «حساب من»): the list scrolls inside a box at most
// 480px tall with its column head on top. The box takes Tab focus (its rows are not links) so the arrow keys scroll it.
// Inside the box the rows take the head's fixed columns, so head and rows line up; phones (one column) have no head.
const cols = "min-[640px]:grid-cols-[minmax(0,1fr)_10rem_9rem]";
const box = [
  "max-h-120 w-full overflow-y-auto overscroll-y-contain border-b border-sand [scrollbar-color:var(--sand)_transparent] [scrollbar-width:thin]",
  "focus-visible:outline-offset-4 [&_li]:min-[640px]:grid-cols-[minmax(0,1fr)_10rem_9rem] [&_li:last-child]:border-b-0",
].join(" ");

export function OrdersBox({ orders }: { orders: Orders }) {
  if (orders.length <= 4) return <OrderList orders={orders} />;
  const [what, total, status] = copy.dashboard.ordersHead;
  return (
    <div role="region" aria-label={copy.dashboard.ordersBox} tabIndex={0} className={box}>
      <div aria-hidden className={`sticky top-0 z-1 grid gap-x-4 border-b border-sand bg-paper py-4 text-caption text-stone max-[639px]:hidden ${cols}`}>
        <span>{what}</span>
        <span>{total}</span>
        <span className="justify-self-end">{status}</span>
      </div>
      <OrderList orders={orders} />
    </div>
  );
}
