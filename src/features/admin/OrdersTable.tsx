"use client";
import { createColumnHelper } from "@tanstack/react-table";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { OrderRow, OrderStatus } from "@/api/adminLists";
import { Button } from "@/components/Button/Button";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { moveOrder } from "./actions";
import { SearchTable } from "./SearchTable";
import styles from "./admin.module.css";

type Row = Omit<OrderRow, "createdAt"> & { date: string; at: number; next: OrderStatus[] };
const o = copy.admin.orders;
const tone: Record<OrderStatus, string> = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };
const asks = ["paid", "cancelled", "returned"] as const; // money or no way back: confirm first

// One step for one order: confirm when it matters, then say what happened (or that the screen was stale).
function Move({ row, to }: { row: Row; to: OrderStatus }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const n = toPersianDigits(row.id);
  const go = async () => {
    const ask = (asks as readonly string[]).includes(to) ? o.confirm[to as (typeof asks)[number]](n) : null;
    if (ask && !(await confirmAction({ title: ask, confirm: o.confirm.yes }))) return;
    start(async () => {
      toast((await moveOrder(row.id, row.status, to)) ? o.moved(n, o.status[to]) : o.stale);
      router.refresh();
    });
  };
  return <Button variant="text" onClick={go} disabled={pending}>{o.move[to as keyof typeof o.move]}<span className="visually-hidden"> — {n}</span></Button>;
}

const col = createColumnHelper<SortedFeatures, Row>();
const columns = col.columns([
  col.accessor("id", { header: o.cols.id, cell: ({ row }) => <bdi>{toPersianDigits(row.original.id)}</bdi> }),
  col.accessor("buyer", { header: o.cols.buyer }),
  col.accessor("city", { header: o.cols.city }),
  col.accessor("items", { header: o.cols.items, cell: ({ row }) => toPersianDigits(row.original.items) }),
  col.accessor("total", { header: o.cols.total, cell: ({ row }) => <bdi>{formatToman(row.original.total)}</bdi> }),
  col.accessor("status", { header: o.cols.status, cell: ({ row }) => <span className={styles.pill} data-tone={tone[row.original.status]}>{o.status[row.original.status]}</span> }),
  col.accessor("at", { header: o.cols.date, cell: ({ row }) => row.original.date }),
  col.display({
    id: "actions", header: copy.team.columns.actions,
    cell: ({ row }) => <div className={styles.rowActions}>{row.original.next.map((to) => <Move key={to} row={row.original} to={to} />)}</div>,
  }),
]);

// F-21.R8: every order, newest first; the team moves each one along.
export function OrdersTable({ orders }: { orders: Row[] }) {
  return <SearchTable id="q-orders" data={orders} columns={columns} caption={copy.admin.nav.orders} text={(r) => `${r.id} ${r.buyer} ${r.phone} ${r.city} ${o.status[r.status]}`} />;
}
