"use client";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { cn } from "@/lib/utils";
import type { Address } from "@/types/address";

type Props = { addresses: Address[]; selected: string | null; onSelect: (id: string) => void; onDelete: (a: Address) => void };

// Square-ish radio cards (8px, dust); the chosen one gets an ink outline (a choice is never the accent, §1).
const card = "grid grid-cols-[minmax(0,1fr)_auto] items-start rounded-control border border-dust bg-paper transition-[border-color] duration-(--t-quick) ease-[ease] hover:border-ink";
const where = "text-small leading-[1.7] wrap-anywhere text-stone";

// Saved addresses as radio cards (ui/radio-group): the arrow keys move between them, the label picks one.
export function AddressPicker({ addresses, selected, onSelect, onDelete }: Props) {
  const c = copy.checkout;
  return (
    <RadioGroup aria-label={c.addressTitle} value={selected ?? ""} onValueChange={onSelect} className="w-full min-w-0">
      {addresses.map((a) => (
        <div key={a.id} className={cn(card, a.id === selected && "border-ink shadow-[inset_0_0_0_1px_var(--ink)]")}>
          <label className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 p-4">
            <RadioGroupItem value={a.id} className="row-span-3 mt-1" />
            <span className="font-semibold">{a.recipient}{copy.common.listSeparator}<bdi>{toPersianDigits(a.phone)}</bdi></span>
            <span className={where}>{[a.province, a.city, a.street].join(copy.common.listSeparator)}</span>
            <span className={where}>{c.fields.postalCode}: <bdi>{toPersianDigits(a.postalCode)}</bdi></span>
          </label>
          <button type="button" aria-label={c.deleteLabel(a.recipient)} onClick={() => onDelete(a)}
            className="min-h-11 cursor-pointer border-0 bg-transparent px-4 py-0 text-ink [font:400_var(--text-small)/1.5_var(--font-ui)] hover:underline hover:underline-offset-4 focus-visible:-outline-offset-2">
            {c.delete}
          </button>
        </div>
      ))}
    </RadioGroup>
  );
}
