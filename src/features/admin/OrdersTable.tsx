"use client";
import { createColumnHelper } from "@tanstack/react-table";
import type { OrderRow, OrderStatus } from "@/api/adminLists";
import { Button } from "@/components/Button/Button";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { moveOrder } from "./actions";
import { SearchTable } from "./SearchTable";
import styles from "./admin.module.css";

type Row = Omit<OrderRow, "createdAt"> & { date: string; next: OrderStatus[] };
const o = copy.admin.orders;
const tone: Record<OrderStatus, string> = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };
const col = createColumnHelper<SortedFeatures, Row>();
const columns = col.columns([
  col.accessor("id", { header: o.cols.id, cell: ({ row }) => <bdi>{toPersianDigits(row.original.id)}</bdi> }),
  col.accessor("buyer", { header: o.cols.buyer }),
  col.accessor("city", { header: o.cols.city }),
  col.accessor("items", { header: o.cols.items, cell: ({ row }) => toPersianDigits(row.original.items) }),
  col.accessor("total", { header: o.cols.total, cell: ({ row }) => <bdi>{formatToman(row.original.total)}</bdi> }),
  col.accessor("status", { header: o.cols.status, cell: ({ row }) => <span className={styles.pill} data-tone={tone[row.original.status]}>{o.status[row.original.status]}</span> }),
  col.accessor("date", { header: o.cols.date }),
  col.display({
    id: "actions", header: copy.team.columns.actions,
    cell: ({ row }) => (
      <div className={styles.rowActions}>
        {row.original.next.map((to) => (
          <form key={to} action={moveOrder}>
            <input type="hidden" name="id" value={row.original.id} /><input type="hidden" name="from" value={row.original.status} /><input type="hidden" name="to" value={to} />
            <Button type="submit" variant="text">{o.move[to as keyof typeof o.move]}<span className="visually-hidden"> — {toPersianDigits(row.original.id)}</span></Button>
          </form>
        ))}
      </div>
    ),
  }),
]);

// F-21.R8: every order, newest first; the team moves each one along.
export function OrdersTable({ orders }: { orders: Row[] }) {
  return <SearchTable id="q-orders" data={orders} columns={columns} caption={copy.admin.nav.orders} text={(r) => `${r.id} ${r.buyer} ${r.city} ${o.status[r.status]}`} />;
}
