"use client";
import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { copy } from "@/copy";
import { tableFeaturesSorted, type SortedFeatures } from "./features";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- column value types differ per column
type Props<T extends RowData> = { data: T[]; columns: ColumnDef<SortedFeatures, T, any>[]; caption: string; empty: string };

// Team tables keep their own rule: 16px cells over a 1px dust line, header in small stone 600, no row hover. Icons in a
// cell stay inline with their words (the ui/ reset would make them blocks).
const cell = "border-b border-dust p-4 text-start align-middle [&_svg]:inline";

// Team lists (F-18) on TanStack Table v9 and the ui/table parts: sortable columns with aria-sort; cells come from the
// caller. Long tables scroll inside their box (70% of the window) with the header row in view, so the box is ours,
// not ui/table's own (its overflow-x container would become the sticky header's scroller).
export function DataTable<T extends RowData>({ data, columns, caption, empty }: Props<T>) {
  const table = useTable({ features: tableFeaturesSorted, columns, data });
  if (!data.length) return <p className="text-stone">{empty}</p>;
  return (
    <div className="relative max-h-[70vh] w-full overflow-auto">
      <table data-slot="table" className="w-full border-collapse text-start text-(length:--text-small)">
        <caption className="visually-hidden">{caption}</caption>
        <TableHeader className="[&_tr]:border-0">
          {table.getHeaderGroups().map((g) => (
            <TableRow key={g.id} className="border-0 hover:bg-transparent">
              {g.headers.map((h) => {
                const dir = h.column.getIsSorted();
                const name = String(h.column.columnDef.header ?? "");
                return (
                  <TableHead
                    key={h.id}
                    scope="col"
                    aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : undefined}
                    className={`${cell} sticky top-0 z-1 h-auto bg-paper text-(length:--text-small) shadow-[inset_0_-1px_0_var(--color-sand)]`}
                  >
                    {h.column.getCanSort() ? (
                      <button
                        type="button"
                        className="min-h-11 cursor-pointer border-0 bg-transparent p-0 text-inherit [font:inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        onClick={h.column.getToggleSortingHandler()}
                        aria-label={`${copy.team.sort}: ${name}`}
                      >
                        {name} <span aria-hidden="true">{dir === "asc" ? "▲" : dir === "desc" ? "▼" : "↕"}</span>
                      </button>
                    ) : name}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((r) => (
            <TableRow key={r.id} className="border-0 hover:bg-transparent">
              {r.getAllCells().map((c) => <TableCell key={c.id} className={cell}><table.FlexRender cell={c} /></TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </table>
    </div>
  );
}
