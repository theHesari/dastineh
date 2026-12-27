import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import styles from "./OrderList.module.css";

type Status = keyof typeof copy.common.orderStatus;
type Item = { id: number; status: Status; total: number; date: string; titles: string[] };
const tone: Record<Status, string> = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };

// F-12.R21 (kit «حساب من»): one row per order — number and date, what was in it, the total, and where it is.
export function OrderList({ orders }: { orders: Item[] }) {
  return (
    <ul className={styles.list}>
      {orders.map((o) => (
        <li key={o.id} className={styles.row}>
          <div className={styles.what}>
            <strong>{copy.dashboard.orderLine(toPersianDigits(o.id), o.date)}</strong>
            <span>{o.titles.join(copy.common.listSeparator)}</span>
          </div>
          <span className={styles.total}><bdi>{formatToman(o.total)}</bdi> {copy.common.toman}</span>
          <span className={styles.pill} data-tone={tone[o.status]}>{copy.common.orderStatus[o.status]}</span>
        </li>
      ))}
    </ul>
  );
}
