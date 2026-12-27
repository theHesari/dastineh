"use client";
import { createColumnHelper } from "@tanstack/react-table";
import { Button } from "@/components/Button/Button";
import { DataTable } from "@/components/DataTable/DataTable";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { closeWishAction } from "./actions";
import styles from "./team.module.css";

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
      <form action={closeWishAction} className={styles.actions}>
        <input type="hidden" name="id" value={row.original.id} />
        <Button type="submit" variant="text">{w.done}<span className="visually-hidden"> — {row.original.body}</span></Button>
      </form>
    ),
  }),
]);

// F-18.R17: buyers' requests and artists' questions, newest first.
export function WishTable({ wishes }: { wishes: WishRow[] }) {
  return <DataTable data={wishes} columns={columns} caption={w.title} empty={copy.team.empty} />;
}
