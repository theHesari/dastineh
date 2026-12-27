import Link from "next/link";
import type { ArtistOps } from "@/api/adminDetails";
import { Icon } from "@/components/Icon/Icon";
import { Ledger } from "@/components/Ledger/Ledger";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { publicUrl } from "@/lib/publicUrl";
import styles from "./admin.module.css";

const A = copy.ops.artist, W = copy.admin.works, S = copy.admin.orders.status;
const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

// F-21.R14: who the artist is, what they earned and owe (sales − commission − subscription = paid to them), their plans,
// works and the orders that include their works.
export function ArtistOpsView({ artist: a }: { artist: ArtistOps }) {
  const net = a.sales - a.commission - a.subscription;
  return (
    <>
      <Link className={styles.back} href="/admin/artists"><Icon name="back" size={16} />{copy.ops.back.artists}</Link>
      <div className={styles.head}>
        <div><h1>{a.name}</h1><p className={styles.muted}>{[a.craft, a.city].filter(Boolean).join(copy.common.metaSeparator)}</p></div>
        <div className={styles.rowActions}>
          <a className={styles.link} href={publicUrl(`/artists/${a.id}`)} target="_blank" rel="noreferrer">{A.publicPage}</a>
          {a.userId && <Link className={styles.link} href={`/admin/users/${a.userId}`}>{A.user}</Link>}
        </div>
      </div>
      <dl className={styles.facts}>
        <div><dt>{copy.admin.artists.cols.plan}</dt><dd>{copy.ops.plan.names[a.plan]}</dd></div>
        <div><dt>{A.verification}</dt><dd>{a.verification ? copy.verification.status[a.verification as keyof typeof copy.verification.status] : a.verified ? copy.verification.status.approved : A.none}</dd></div>
      </dl>
      <Ledger figures={[
        { label: A.figures.sales, value: formatToman(a.sales) }, { label: A.figures.commission, value: formatToman(a.commission) },
        { label: A.figures.subscription, value: formatToman(a.subscription) }, { label: A.figures.net, value: formatToman(net) },
      ]} />
      <section aria-labelledby="a-plans"><h2 id="a-plans">{A.plans}</h2>
        <ol className={styles.timeline}>{a.plans.map((p, k) => <li key={k}><strong>{copy.ops.plan.names[p.plan]}</strong><span>{A.since(day.format(p.from))}</span><span /></li>)}</ol>
      </section>
      <section aria-labelledby="a-works"><h2 id="a-works">{A.works}</h2>
        <div className={styles.scroll}><table className={styles.table}>
          <thead><tr>{[W.cols.title, W.cols.price, W.cols.stock, W.cols.status].map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{a.works.map((w) => (
            <tr key={w.id}><td><a href={publicUrl(`/works/${w.id}`)} target="_blank" rel="noreferrer">{w.title}</a></td><td><bdi>{formatToman(w.price)}</bdi></td>
              <td>{toPersianDigits(w.stock)}</td><td><span className={styles.pill} data-tone={w.hidden ? "off" : w.featured ? "seal" : undefined}>{w.hidden ? W.status.hidden : w.featured ? W.status.featured : W.status.public}</span></td></tr>
          ))}</tbody>
        </table></div>
      </section>
      <section aria-labelledby="a-orders"><h2 id="a-orders">{A.orders}</h2>
        <div className={styles.scroll}><table className={styles.table}>
          <thead><tr>{[copy.admin.orders.cols.id, copy.admin.orders.cols.buyer, copy.admin.orders.cols.total, copy.admin.orders.cols.status, copy.admin.orders.cols.date].map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{a.orders.map((o) => (
            <tr key={o.id}><td><Link href={`/admin/orders/${o.id}`}>{toPersianDigits(o.id)}</Link></td><td>{o.buyer}</td><td><bdi>{formatToman(o.total)}</bdi></td><td>{S[o.status]}</td><td className={styles.muted}>{day.format(o.createdAt)}</td></tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );
}
