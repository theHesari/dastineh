import Link from "next/link";
import type { OrderDetail } from "@/api/adminDetails";
import { NEXT_STATUS } from "@/api/adminLists";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { OrderMove } from "./OrderMove";
import styles from "./admin.module.css";

const O = copy.ops.order, S = copy.admin.orders.status;
const when = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium", timeStyle: "short" });

// F-21.R13 (kit «سفارش ۱۵»): the buyer and address, the lines with each artist's commission, the history, the next steps.
export function OrderDetailView({ order: d }: { order: OrderDetail }) {
  const commission = d.items.reduce((t, i) => t + Math.round((i.price * i.qty * i.pct) / 100), 0);
  return (
    <>
      <Link className={styles.back} href="/admin/orders"><Icon name="back" size={16} />{copy.ops.back.orders}</Link>
      <div className={styles.head}>
        <h1>{O.title(toPersianDigits(d.id))}</h1>
        <div className={styles.rowActions}><span className={styles.pill}>{S[d.status]}</span>{(NEXT_STATUS[d.status] ?? []).map((to) => <OrderMove key={to} id={d.id} from={d.status} to={to} />)}</div>
      </div>
      <section aria-labelledby="o-buyer"><h2 id="o-buyer">{O.buyer}</h2>
        <dl className={styles.facts}>
          <div><dt>{copy.admin.orders.cols.buyer}</dt><dd><Link href={`/admin/users/${d.buyerId}`}>{d.buyer}</Link> — {d.recipient}</dd></div>
          <div><dt>{copy.admin.users.cols.phone}</dt><dd><bdi dir="ltr">{toPersianDigits(d.phone)}</bdi></dd></div>
          <div><dt>{copy.admin.orders.cols.city}</dt><dd>{[d.province, d.city, d.street].join(copy.common.listSeparator)}</dd></div>
          <div><dt>{O.postal}</dt><dd><bdi dir="ltr">{toPersianDigits(d.postalCode)}</bdi></dd></div>
        </dl>
      </section>
      <section aria-labelledby="o-items"><h2 id="o-items">{O.items}</h2>
        <div className={styles.scroll}><table className={styles.table}>
          <thead><tr>{Object.values(O.cols).map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {d.items.map((i) => (
              <tr key={i.title}>
                <td>{i.title}</td><td>{i.artistId ? <Link href={`/admin/artists/${i.artistId}`}>{i.artist}</Link> : "—"}</td>
                <td><bdi>{formatToman(i.price)}</bdi></td><td>{toPersianDigits(i.qty)}</td><td>{copy.ops.percent(toPersianDigits(i.pct))}</td>
                <td><bdi>{formatToman(Math.round((i.price * i.qty * i.pct) / 100))}</bdi></td>
              </tr>
            ))}
            <tr><th scope="row">{O.total}</th><td /><td><bdi>{formatToman(d.total)}</bdi></td><td /><td /><td><bdi>{formatToman(commission)}</bdi></td></tr>
          </tbody>
        </table></div>
      </section>
      <section aria-labelledby="o-history"><h2 id="o-history">{O.history}</h2>
        <ol className={styles.timeline}>
          {d.events.map((e, k) => <li key={k}><strong>{S[e.status as keyof typeof S] ?? e.status}</strong><span>{when.format(e.at)}</span><span>{e.actor ? O.by(e.actor) : O.system}</span></li>)}
        </ol>
      </section>
    </>
  );
}
