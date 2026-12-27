"use client";
import type { ColumnDef, RowData } from "@tanstack/react-table";
import { useState } from "react";
import { DataTable } from "@/components/DataTable/DataTable";
import type { SortedFeatures } from "@/components/DataTable/features";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import { toLatinDigits } from "@/lib/digits";
import { normalizeFa } from "@/lib/normalize";
import styles from "./SearchTable.module.css";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- column value types differ per column
type Props<T extends RowData> = { id: string; data: T[]; columns: ColumnDef<SortedFeatures, T, any>[]; caption: string; text: (row: T) => string };

// F-21.R7: an admin table with one search box over the row's text (Persian letters, spacing and digits normalised), sortable columns.
export function SearchTable<T extends RowData>({ id, data, columns, caption, text }: Props<T>) {
  const [q, setQ] = useState("");
  const norm = (s: string) => toLatinDigits(normalizeFa(s)); // «۱۵» finds order 15, «۰۹۱۲» finds 0912…
  const needle = norm(q);
  const rows = needle ? data.filter((r) => norm(text(r)).includes(needle)) : data;
  return (
    <div className={styles.wrap}>
      <div className={styles.search}>
        <Icon name="search" />
        <label className="visually-hidden" htmlFor={id}>{copy.admin.search}</label>
        <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={copy.admin.search} />
      </div>
      <DataTable data={rows} columns={columns} caption={caption} empty={copy.admin.empty} />
    </div>
  );
}
