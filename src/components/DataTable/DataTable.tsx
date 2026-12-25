"use client";
import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { copy } from "@/copy";
import styles from "./DataTable.module.css";
import { tableFeaturesSorted, type SortedFeatures } from "./features";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- column value types differ per column
type Props<T extends RowData> = { data: T[]; columns: ColumnDef<SortedFeatures, T, any>[]; caption: string; empty: string };

// Team lists (F-18) on TanStack Table v9: sortable columns with aria-sort; cells come from the caller.
export function DataTable<T extends RowData>({ data, columns, caption, empty }: Props<T>) {
  const table = useTable({ features: tableFeaturesSorted, columns, data });
  if (!data.length) return <p className={styles.empty}>{empty}</p>;
  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          {table.getHeaderGroups().map((g) => (
            <tr key={g.id}>
              {g.headers.map((h) => {
                const dir = h.column.getIsSorted();
                const name = String(h.column.columnDef.header ?? "");
                return (
                  <th key={h.id} scope="col" aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : undefined}>
                    {h.column.getCanSort() ? (
                      <button type="button" className={styles.sort} onClick={h.column.getToggleSortingHandler()} aria-label={`${copy.team.sort}: ${name}`}>
                        {name} <span aria-hidden="true">{dir === "asc" ? "▲" : dir === "desc" ? "▼" : "↕"}</span>
                      </button>
                    ) : name}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((r) => (
            <tr key={r.id}>{r.getAllCells().map((c) => <td key={c.id}><table.FlexRender cell={c} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
