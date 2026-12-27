"use client";
import { createColumnHelper } from "@tanstack/react-table";
import type { SortedFeatures } from "@/components/DataTable/features";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/DataTable/DataTable";
import { copy } from "@/copy";
import { decideVerification } from "./actions";
import { team } from "./styles";

export type VerificationItem = { artistId: string; artistName: string; status: "requested" | "reviewing" | "approved" | "declined"; reason: string | null; updated: string; at: number };

const t = copy.team;
const statusText = copy.verification.status;

function Decide({ row }: { row: VerificationItem }) {
  const hidden = <><input type="hidden" name="artistId" value={row.artistId} /><input type="hidden" name="from" value={row.status} /></>;
  const who = <span className="visually-hidden"> — {row.artistName}</span>;
  return (
    <div className={team.actions}>
      {row.status === "requested" && (
        <form action={decideVerification}>{hidden}<input type="hidden" name="status" value="reviewing" /><Button type="submit" variant="text">{t.verify.received}{who}</Button></form>
      )}
      {row.status !== "approved" && (
        <form action={decideVerification}>{hidden}<input type="hidden" name="status" value="approved" /><Button type="submit" variant="text">{t.verify.approve}{who}</Button></form>
      )}
      <form action={decideVerification} className={team.decline}>
        {hidden}
        <input type="hidden" name="status" value="declined" />
        <label className="visually-hidden" htmlFor={`reason-${row.artistId}`}>{t.verify.reason} — {row.artistName}</label>
        <Input id={`reason-${row.artistId}`} name="reason" required maxLength={200} placeholder={t.verify.reason} className={team.input} />
        <Button type="submit" variant="text">{row.status === "approved" ? t.verify.withdraw : t.verify.decline}{who}</Button>
      </form>
    </div>
  );
}

const helper = createColumnHelper<SortedFeatures, VerificationItem>();
const columns = helper.columns([
  helper.accessor("artistName", { header: t.columns.artist }),
  helper.accessor("status", {
    header: t.columns.status,
    cell: ({ row }) => (
      <>
        {statusText[row.original.status]}
        {row.original.reason && <span className={team.reason}>{copy.verification.reasonBy(row.original.reason)}</span>}
      </>
    ),
  }),
  helper.accessor("at", { header: t.columns.updated, cell: ({ row }) => row.original.updated }),
  helper.display({ id: "actions", header: t.columns.actions, cell: ({ row }) => <Decide row={row.original} /> }),
]);

export function VerificationTable({ rows }: { rows: VerificationItem[] }) {
  return <DataTable data={rows} columns={columns} caption={t.nav.verifications} empty={t.empty} />;
}
