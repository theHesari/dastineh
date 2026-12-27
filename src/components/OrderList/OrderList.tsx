import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";

type Status = keyof typeof copy.common.orderStatus;
type Item = { id: number; status: Status; total: number; date: string; titles: string[] };
type Tone = "warn" | "seal" | "ok" | "off";
const tone: Record<Status, Tone> = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };
// Status pill (DESIGN-SYSTEM §6): caption, pill, the state's own colour pair.
const pill: Record<Tone, string> = {
  warn: "bg-warning-bg text-warning",
  ok: "bg-success-bg text-success",
  off: "bg-sand text-stone",
  seal: "bg-seal-tint text-seal-dark",
};

// F-12.R21 (kit «حساب من»): one row per order — number and date, what was in it, the total, and where it is.
export function OrderList({ orders }: { orders: Item[] }) {
  return (
    <ul className="m-0 grid w-full list-none p-0">
      {orders.map((o) => (
        <li key={o.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-sand py-4 min-[640px]:grid-cols-[minmax(0,1fr)_auto_9rem]">
          <div className="grid min-w-0 gap-1">
            <strong>{copy.dashboard.orderLine(toPersianDigits(o.id), o.date)}</strong>
            <span className="text-(length:--text-small) wrap-anywhere text-stone">{o.titles.join(copy.common.listSeparator)}</span>
          </div>
          <span className="whitespace-nowrap tabular-nums"><bdi>{formatToman(o.total)}</bdi> {copy.common.toman}</span>
          <span className={`justify-self-start rounded-full px-2 text-(length:--text-caption) whitespace-nowrap min-[640px]:justify-self-end ${pill[tone[o.status]]}`} data-tone={tone[o.status]}>
            {copy.common.orderStatus[o.status]}
          </span>
        </li>
      ))}
    </ul>
  );
}
