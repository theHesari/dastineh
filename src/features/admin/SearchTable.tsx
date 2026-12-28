"use client";
import type { ColumnDef, RowData } from "@tanstack/react-table";
import { useState } from "react";
import { DataTable } from "@/components/DataTable/DataTable";
import type { SortedFeatures } from "@/components/DataTable/features";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import { toLatinDigits } from "@/lib/digits";
import { normalizeFa } from "@/lib/normalize";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- column value types differ per column
type Props<T extends RowData> = { id: string; data: T[]; columns: ColumnDef<SortedFeatures, T, any>[]; caption: string; text: (row: T) => string };

// The approved search shape (F-02.R1b), without a button: results filter as you type. controls.css (unlayered) draws a
// focus ring on every input; here the pill shows focus instead, so the input's own ring is switched off with !important.
const box = [
  "flex min-h-12 max-w-[420px] items-center gap-2 rounded-full border border-dust bg-paper px-4 text-stone",
  "focus-within:border-ink focus-within:shadow-[inset_0_0_0_1px_var(--color-ink)]",
].join(" ");
const field = "min-h-11 min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-(length:--text-body) leading-[1.6] font-normal text-ink focus-visible:shadow-none! focus-visible:outline-none!";

// F-21.R7: an admin table with one search box over the row's text (Persian letters, spacing and digits normalised), sortable columns.
export function SearchTable<T extends RowData>({ id, data, columns, caption, text }: Props<T>) {
  const [q, setQ] = useState("");
  const norm = (s: string) => toLatinDigits(normalizeFa(s)); // «۱۵» finds order 15, «۰۹۱۲» finds 0912…
  const needle = norm(q);
  const rows = needle ? data.filter((r) => norm(text(r)).includes(needle)) : data;
  return (
    <div className="grid gap-6">
      <div className={box}>
        <Icon name="search" />
        <label className="visually-hidden" htmlFor={id}>{copy.admin.search}</label>
        <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={copy.admin.search} className={field} />
      </div>
      <DataTable data={rows} columns={columns} caption={caption} empty={copy.admin.empty} />
    </div>
  );
}
