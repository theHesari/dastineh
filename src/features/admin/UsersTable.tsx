"use client";
import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import type { UserRow } from "@/api/adminLists";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { SearchTable } from "./SearchTable";
import styles from "./admin.module.css";

type Row = Omit<UserRow, "joined"> & { joined: string; at: number };
const U = copy.admin.users;
const col = createColumnHelper<SortedFeatures, Row>();
const columns = col.columns([
  col.accessor("name", { header: U.cols.name, cell: ({ row }) => <Link href={`/admin/users/${row.original.id}`}>{row.original.name}</Link> }),
  col.accessor("phone", { header: U.cols.phone, cell: ({ row }) => <bdi dir="ltr">{toPersianDigits(row.original.phone)}</bdi> }),
  col.accessor("role", { header: U.cols.role, cell: ({ row }) => <span className={styles.pill} data-tone={row.original.role === "team" ? "seal" : undefined}>{U.role[row.original.role]}</span> }),
  col.accessor("orders", { header: U.cols.orders, cell: ({ row }) => toPersianDigits(row.original.orders) }),
  col.accessor("at", { header: U.cols.joined, cell: ({ row }) => row.original.joined }),
]);

// F-21.R10: everyone who signed up, newest first, with what they are on the site and how often they ordered.
export function UsersTable({ users }: { users: Row[] }) {
  return <SearchTable id="q-users" data={users} columns={columns} caption={copy.admin.nav.users} text={(r) => `${r.name} ${r.phone} ${U.role[r.role]}`} />;
}
