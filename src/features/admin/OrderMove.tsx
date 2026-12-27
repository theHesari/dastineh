"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { OrderStatus } from "@/api/adminLists";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { toPersianDigits } from "@/lib/digits";
import { moveOrder } from "./actions";

const o = copy.admin.orders;
const asks = ["paid", "cancelled", "returned"] as const; // money or no way back: confirm first

// F-21.R8: one step for one order — confirm when it matters, then say what happened (or that the screen was stale).
export function OrderMove({ id, from, to }: { id: number; from: OrderStatus; to: OrderStatus }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const n = toPersianDigits(id);
  const go = async () => {
    const ask = (asks as readonly string[]).includes(to) ? o.confirm[to as (typeof asks)[number]](n) : null;
    if (ask && !(await confirmAction({ title: ask, confirm: o.confirm.yes }))) return;
    start(async () => {
      toast((await moveOrder(id, from, to)) ? o.moved(n, o.status[to]) : o.stale);
      router.refresh();
    });
  };
  return <Button variant="text" onClick={go} disabled={pending}>{o.move[to as keyof typeof o.move]}<span className="visually-hidden"> — {n}</span></Button>;
}
