"use client";
import { createColumnHelper } from "@tanstack/react-table";
import type { OrderRow, OrderStatus } from "@/api/adminLists";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import Link from "next/link";
import { OrderMove } from "./OrderMove";
import { SearchTable } from "./SearchTable";
import { Pill, type Tone } from "./Pill";
import { ui } from "./styles";

type Row = Omit<OrderRow, "createdAt"> & { date: string; at: number; next: OrderStatus[] };
const o = copy.admin.orders;
const tone: Record<OrderStatus, Tone> = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };

const col = createColumnHelper<SortedFeatures, Row>();
const columns = col.columns([
  col.accessor("id", { header: o.cols.id, cell: ({ row }) => <Link href={`/admin/orders/${row.original.id}`}><bdi>{toPersianDigits(row.original.id)}</bdi></Link> }),
  col.accessor("buyer", { header: o.cols.buyer }),
  col.accessor("city", { header: o.cols.city }),
  col.accessor("items", { header: o.cols.items, cell: ({ row }) => toPersianDigits(row.original.items) }),
  col.accessor("total", { header: o.cols.total, cell: ({ row }) => <bdi>{formatToman(row.original.total)}</bdi> }),
  col.accessor("status", { header: o.cols.status, cell: ({ row }) => <Pill tone={tone[row.original.status]}>{o.status[row.original.status]}</Pill> }),
  col.accessor("at", { header: o.cols.date, cell: ({ row }) => row.original.date }),
  col.display({
    id: "actions", header: copy.team.columns.actions,
    cell: ({ row }) => <div className={ui.rowActions}>{row.original.next.map((to) => <OrderMove key={to} id={row.original.id} from={row.original.status} to={to} />)}</div>,
  }),
]);

// F-21.R8: every order, newest first; the team moves each one along.
export function OrdersTable({ orders }: { orders: Row[] }) {
  return <SearchTable id="q-orders" data={orders} columns={columns} caption={copy.admin.nav.orders} text={(r) => `${r.id} ${r.buyer} ${r.phone} ${r.city} ${o.status[r.status]}`} />;
}
