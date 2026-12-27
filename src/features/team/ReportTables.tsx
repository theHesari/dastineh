"use client";
import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import { Button } from "@/components/Button/Button";
import { DataTable } from "@/components/DataTable/DataTable";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { publicUrl } from "@/lib/publicUrl";
import { reopenReport, resolveReport, unhideWork } from "./actions";
import styles from "./team.module.css";

export type OpenReport = { workId: string; title: string; artistName: string; count: number; reasons: string[]; latest: string; at: number };
export type HiddenWork = { workId: string; title: string; artistName: string; hidden: string; at: number };

const t = copy.team;
const reasonText = (r: string) => copy.report.reasons[r as keyof typeof copy.report.reasons] ?? r;
const act = (action: (f: FormData) => Promise<void>, workId: string, label: string, title: string, resolution?: string) => (
  <form action={action}>
    <input type="hidden" name="workId" value={workId} />
    {resolution && <input type="hidden" name="resolution" value={resolution} />}
    <Button type="submit" variant="text">{label}<span className="visually-hidden"> — {title}</span></Button>
  </form>
);

const open = createColumnHelper<SortedFeatures, OpenReport>();
const openColumns = open.columns([
  open.accessor("title", { header: t.reports.work, cell: ({ row }) => <Link href={publicUrl(`/works/${row.original.workId}`)} target="_blank">{row.original.title}</Link> }),
  open.accessor("artistName", { header: t.columns.artist }),
  open.accessor("reasons", { header: t.reports.reasons, enableSorting: false, cell: ({ row }) => row.original.reasons.map(reasonText).join(copy.common.listSeparator) }),
  open.accessor("count", { header: t.reports.count, cell: ({ row }) => toPersianDigits(row.original.count) }),
  open.accessor("at", { header: t.columns.updated, cell: ({ row }) => row.original.latest }),
  open.display({
    id: "actions",
    header: t.columns.actions,
    cell: ({ row }) => (
      <div className={styles.actions}>
        {act(resolveReport, row.original.workId, t.reports.dismiss, row.original.title, "dismissed")}
        {act(resolveReport, row.original.workId, t.reports.hide, row.original.title, "hidden")}
      </div>
    ),
  }),
]);

const hidden = createColumnHelper<SortedFeatures, HiddenWork>();
const hiddenColumns = hidden.columns([
  hidden.accessor("title", { header: t.reports.work }),
  hidden.accessor("artistName", { header: t.columns.artist }),
  hidden.accessor("at", { header: t.columns.updated, cell: ({ row }) => row.original.hidden }),
  hidden.display({ id: "actions", header: t.columns.actions, cell: ({ row }) => act(unhideWork, row.original.workId, t.reports.unhide, row.original.title) }),
]);

export type ResolvedRow = { workId: string; title: string; resolution: "dismissed" | "hidden"; count: number; by: string | null; date: string; at: number };
const rc = createColumnHelper<SortedFeatures, ResolvedRow>();
const R = copy.ops.reports;
const resolvedColumns = rc.columns([
  rc.accessor("title", { header: t.reports.work }),
  rc.accessor("resolution", { header: t.columns.status, cell: ({ row }) => R.resolution[row.original.resolution] }),
  rc.accessor("count", { header: R.count, cell: ({ row }) => toPersianDigits(row.original.count) }),
  rc.accessor("by", { header: R.by, cell: ({ row }) => row.original.by ?? "—" }),
  rc.accessor("at", { header: t.columns.updated, cell: ({ row }) => row.original.date }),
  rc.display({ id: "actions", header: t.columns.actions, cell: ({ row }) => (row.original.resolution === "dismissed" ? act(reopenReport, row.original.workId, R.reopen, row.original.title) : null) }),
]);

type Props = { reports: OpenReport[]; hiddenWorks: HiddenWork[]; resolved: ResolvedRow[] };

export function ReportTables({ reports, hiddenWorks, resolved }: Props) {
  return (
    <>
      <section className={styles.section} aria-labelledby="open-reports"><h2 id="open-reports">{t.reports.open}</h2>
        <DataTable data={reports} columns={openColumns} caption={t.reports.open} empty={t.empty} />
      </section>
      {hiddenWorks.length > 0 && (
        <section className={styles.section} aria-labelledby="hidden-works"><h2 id="hidden-works">{t.reports.hidden}</h2>
          <DataTable data={hiddenWorks} columns={hiddenColumns} caption={t.reports.hidden} empty={t.empty} />
        </section>
      )}
      {resolved.length > 0 && (
        <section className={styles.section} aria-labelledby="resolved-reports"><h2 id="resolved-reports">{R.resolved}</h2>
          <DataTable data={resolved} columns={resolvedColumns} caption={R.resolved} empty={t.empty} />
        </section>
      )}
    </>
  );
}
