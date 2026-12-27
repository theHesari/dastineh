"use client";
import Image from "next/image";
import Link from "next/link";
import { Icon, toIconName } from "@/components/Icon/Icon";
import { QuantityStepper } from "@/components/QuantityStepper/QuantityStepper";
import { copy } from "@/copy";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { formatToman } from "@/lib/money";
import type { Listing } from "@/types/listing";
import { cart } from "./store";

const meta = "text-caption leading-[1.6] text-stone";

// One basket row (§4: the same 4:5 cream frame as every work): photo, name and maker, unit price, quantity, line total, remove (asks first).
export function CartLine({ work, qty }: { work: Listing; qty: number }) {
  const c = copy.cart;
  const t = copy.common.toman;
  const remove = async () => {
    if (!(await confirmAction({ title: c.removeConfirm(work.title), body: c.removeConfirmBody, confirm: c.remove }))) return;
    cart.remove(work.id);
    toast(c.removed);
  };
  return (
    <li className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 border-b border-sand py-6 min-[640px]:grid-cols-[72px_minmax(0,1fr)_auto_12ch]">
      <Link href={`/works/${work.id}`} className="relative grid aspect-[4/5] w-[72px] place-items-center overflow-hidden rounded-none bg-cream text-stone [&_img]:object-cover" tabIndex={-1} aria-hidden="true">
        {work.image ? <Image src={work.image.src} alt="" fill sizes="72px" /> : <Icon name={toIconName(work.placeholderIcon)} size={32} />}
      </Link>
      <div className="col-[2/-1] grid min-w-0 gap-1 min-[640px]:col-auto">
        <Link href={`/works/${work.id}`} className="font-semibold text-ink no-underline wrap-anywhere hover:underline hover:underline-offset-4">{work.title}</Link>
        <span className={meta}><bdi>{work.artist.name}</bdi></span>
        <span className={meta}><span className="visually-hidden">{c.unitPrice}: </span><bdi>{formatToman(work.price)}</bdi> {t}</span>
      </div>
      <div className="col-[1/3] flex items-center gap-2 min-[640px]:col-auto">
        <QuantityStepper title={work.title} qty={qty} max={Math.min(99, work.stock ?? 99)} onChange={(n) => cart.setQty(work.id, n)} />
        <button type="button" className="min-h-11 cursor-pointer border-0 bg-transparent px-4 py-0 text-ink [font:400_var(--text-small)/1.5_var(--font-ui)] hover:underline hover:underline-offset-4" aria-label={c.removeLabel(work.title)} onClick={remove}>{c.remove}</button>
      </div>
      <p className="col-[3] text-small leading-[1.8] font-semibold whitespace-nowrap tabular-nums min-[640px]:col-auto min-[640px]:text-end"><span className="visually-hidden">{c.lineTotal}: </span><bdi>{formatToman(work.price * qty)}</bdi><small className="ms-1 text-caption font-normal text-stone">{t}</small></p>
    </li>
  );
}
