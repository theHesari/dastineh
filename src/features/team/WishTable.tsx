"use client";
import { createColumnHelper } from "@tanstack/react-table";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/DataTable/DataTable";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { closeWishAction } from "./actions";
import { team } from "./styles";

export type WishRow = { id: number; kind: "wish" | "question"; body: string; phone: string | null; date: string; at: number };

const w = copy.wish.team;
const col = createColumnHelper<SortedFeatures, WishRow>();
const columns = col.columns([
  col.accessor("kind", { header: w.kind, cell: ({ row }) => w.kinds[row.original.kind] }),
  col.accessor("body", { header: w.body, enableSorting: false }),
  col.accessor("phone", { header: w.phone, enableSorting: false, cell: ({ row }) => (row.original.phone ? <bdi dir="ltr">{toPersianDigits(row.original.phone)}</bdi> : "—") }),
  col.accessor("at", { header: w.date, cell: ({ row }) => row.original.date }),
  col.display({
    id: "actions",
    header: copy.team.columns.actions,
    cell: ({ row }) => (
      <form action={closeWishAction} className={team.decline}>
        <input type="hidden" name="id" value={row.original.id} />
        <label className="visually-hidden" htmlFor={`reply-${row.original.id}`}>{copy.ops.messages.reply} — {row.original.body}</label>
        <Input id={`reply-${row.original.id}`} name="reply" maxLength={500} placeholder={copy.ops.messages.reply} className={team.input} />
        <Button type="submit" variant="text">{copy.ops.messages.close}<span className="visually-hidden"> — {row.original.body}</span></Button>
      </form>
    ),
  }),
]);

// F-18.R17: buyers' requests and artists' questions, newest first.
export function WishTable({ wishes }: { wishes: WishRow[] }) {
  return <DataTable data={wishes} columns={columns} caption={w.title} empty={copy.team.empty} />;
}

export type ClosedRow = { id: number; kind: "wish" | "question"; body: string; reply: string | null; by: string | null; date: string; at: number };
const cc = createColumnHelper<SortedFeatures, ClosedRow>();
const closedColumns = cc.columns([
  cc.accessor("kind", { header: w.kind, cell: ({ row }) => w.kinds[row.original.kind] }),
  cc.accessor("body", { header: w.body, enableSorting: false }),
  cc.accessor("reply", { header: copy.ops.messages.note, enableSorting: false, cell: ({ row }) => row.original.reply ?? "—" }),
  cc.accessor("by", { header: copy.ops.messages.by, cell: ({ row }) => row.original.by ?? "—" }),
  cc.accessor("at", { header: copy.ops.messages.at, cell: ({ row }) => row.original.date }),
]);

// F-21.R17: closed messages with the team's note, who closed them and when.
export function ClosedWishTable({ wishes }: { wishes: ClosedRow[] }) {
  return <DataTable data={wishes} columns={closedColumns} caption={copy.ops.messages.closed} empty={copy.team.empty} />;
}
