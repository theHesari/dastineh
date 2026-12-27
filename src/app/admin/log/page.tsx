import Link from "next/link";
import { ACTIVITY_KINDS, listActivityLog, type ActivityKind } from "@/api/activity";
import { AdminPager } from "@/components/AdminPager/AdminPager";
import { copy } from "@/copy";
import { pageOf } from "@/features/admin/page";
import { ui } from "@/features/admin/styles";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

type Search = Promise<Record<string, string | string[] | undefined>>;
const L = copy.ops.log;
const when = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium", timeStyle: "short" });

async function Log({ searchParams }: { searchParams: Search }) {
  await requireTeam();
  const raw = String([(await searchParams).kind].flat()[0] ?? "");
  const kind = (ACTIVITY_KINDS as string[]).includes(raw) ? (raw as ActivityKind) : null;
  const page = await pageOf(searchParams);
  const { rows, pages } = await listActivityLog(kind, page);
  return (
    <>
      <nav className={ui.chips} aria-label={L.filter}>
        <Link className={ui.chip} href="/admin/log" aria-current={!kind ? "true" : undefined}>{L.all}</Link>
        {ACTIVITY_KINDS.map((k) => <Link className={ui.chip} key={k} href={`/admin/log?kind=${k}`} aria-current={kind === k ? "true" : undefined}>{L.kinds[k]}</Link>)}
      </nav>
      {rows.length ? (
        <div className={ui.scroll}><table className={ui.table}>
          <thead><tr>{Object.values(L.cols).map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}><td>{r.actor ?? L.system}</td><td>{L.actions[r.action] ?? r.action}</td><td>{L.kinds[r.kind]}: {r.target}</td><td className={ui.muted}>{when.format(r.at)}</td></tr>
          ))}</tbody>
        </table></div>
      ) : <p className={ui.muted}>{copy.admin.empty}</p>}
      <AdminPager base="/admin/log" page={page} pages={pages} extra={kind ? `&kind=${kind}` : ""} />
    </>
  );
}

// F-21.R12: who did what, newest first, filterable by kind.
export default function LogPage({ searchParams }: { searchParams: Search }) {
  return <TeamPage title={L.title}><Log searchParams={searchParams} /></TeamPage>;
}
