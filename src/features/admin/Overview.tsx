import Link from "next/link";
import { getOverview, listActivity, listWeeks, type Activity } from "@/api/adminOverview";
import { Icon } from "@/components/Icon/Icon";
import { Ledger } from "@/components/Ledger/Ledger";
import { WeekChart } from "@/components/WeekChart/WeekChart";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { ui } from "./styles";

const a = copy.admin;
const fa = (n: number) => toPersianDigits(n);
const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "short", day: "numeric" });
const when = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium", timeStyle: "short" });
export const PERIODS = ["7", "30", "all"] as const;
export type Period = (typeof PERIODS)[number];

const event = (e: Activity) =>
  e.kind === "user" ? a.events.user : e.kind === "work" ? a.events.work(e.what) : e.kind === "order" ? a.events.order(formatToman(Number(e.what))) : a.events.report(e.what);

// F-21.R3–R6 (kit «مدیریت» نمای کلی): period switch, the figures ledger, what needs action, weekly growth, latest activity.
export async function Overview({ period }: { period: Period }) {
  const [o, weeks, activity] = await Promise.all([getOverview(period === "all" ? null : Number(period)), listWeeks(), listActivity()]);
  const f = a.figures;
  const todo = [
    [o.todo.verifications, a.todo.verifications, "/admin/verifications"],
    [o.todo.reports, a.todo.reports, "/admin/reports"],
    [o.todo.messages, a.todo.messages, "/admin/messages"],
  ] as const;
  return (
    <>
      <div className={ui.head}>
        <h1>{a.nav.overview}</h1>
        <nav className={ui.seg} aria-label={a.periodLabel}>
          {PERIODS.map((p) => <Link key={p} className={ui.segLink} href={`/admin?period=${p}`} aria-current={p === period ? "true" : undefined}>{a.periods[p]}</Link>)}
        </nav>
      </div>
      <Ledger figures={[
        { label: f.users, value: fa(o.users), note: period === "all" ? undefined : f.newUsers(fa(o.newUsers)) },
        { label: f.artists, value: fa(o.artists), note: f.verified(fa(o.verified)) },
        { label: f.works, value: fa(o.works), note: f.hidden(fa(o.hidden)) },
        { label: f.orders, value: fa(o.orders), note: f.awaiting(fa(o.awaiting)) },
        { label: f.sales, value: formatToman(o.sales), note: f.salesNote },
        { label: f.income, value: formatToman(o.income), note: copy.ops.income.split(formatToman(o.commission), formatToman(o.subscription)) },
      ]} />
      <div className={ui.split}>
        <section aria-labelledby="todo-title">
          <h2 id="todo-title">{a.todo.title}</h2>
          <ul className={ui.todo}>
            {todo.map(([n, label, href]) => (
              <li key={href} className={ui.todoItem} data-zero={n === 0 || undefined}><strong className={ui.todoCount}>{fa(n)}</strong><span>{label}</span><Link className={ui.todoLink} href={href}>{a.todo.go}<Icon name="arrow" size={16} /></Link></li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="growth-title">
          <h2 id="growth-title">{a.growth}</h2>
          <WeekChart label={a.growth} weeks={weeks.map((w) => day.format(w.start))}
            series={[{ name: a.growthSeries.users, values: weeks.map((w) => w.users) }, { name: a.growthSeries.works, values: weeks.map((w) => w.works) }, { name: a.growthSeries.orders, values: weeks.map((w) => w.orders) }]} />
        </section>
      </div>
      <section aria-labelledby="activity-title">
        <h2 id="activity-title">{a.activity}</h2>
        <table className={ui.table}>
          <tbody>{activity.map((e, i) => <tr key={i}><td><strong>{e.who}</strong></td><td>{event(e)}</td><td className={ui.muted}>{when.format(e.at)}</td></tr>)}</tbody>
        </table>
      </section>
    </>
  );
}
