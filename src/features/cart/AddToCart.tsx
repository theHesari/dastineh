"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/Button/Button";
import { QuantityStepper } from "@/components/QuantityStepper/QuantityStepper";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { toast } from "@/features/feedback/toast";
import { cart } from "./store";
import { useCart } from "./useCart";

// F-06: choose how many (never more than the stock left), add, and always see how many are already in the basket.
export function AddToCart({ workId, title, stock }: { workId: string; title: string; stock: number }) {
  const [qty, setQty] = useState(1);
  const inBasket = useCart().find((l) => l.id === workId)?.qty ?? 0;
  const c = copy.common.cart;
  const left = Math.min(99, stock) - inBasket;
  const n = Math.max(1, Math.min(qty, left));
  return (
    <div className="grid w-full justify-items-start gap-2">
      <div className="flex w-full flex-wrap items-center gap-4 *:last:flex-1">
        {left > 0 && <QuantityStepper title={title} qty={n} max={left} onChange={(v) => setQty(Math.min(left, Math.max(1, v)))} />}
        {left > 0 ? (
          <Button icon="cart" onClick={() => { cart.add(workId, n); setQty(1); toast(c.added); }}>{copy.common.buttons.addToCart}</Button>
        ) : (
          <Button disabled>{stock > 0 ? c.allInBasket : c.soldOut}</Button>
        )}
      </div>
      {inBasket > 0 && (
        <p className="text-caption leading-[1.6] text-stone" data-testid="in-basket">
          {c.inBasket(toPersianDigits(inBasket))} <Link href="/cart" className="font-semibold text-ink">{c.view}</Link>
        </p>
      )}
    </div>
  );
}
