import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Table text in small (§2), sand hairlines between rows (§5), headers in caption stone 600; numbers should use
// tabular digits (add `tabular-nums` on price/count cells). Start-aligned, so headers sit on the right in RTL.
function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table data-slot="table" className={cn("w-full caption-bottom text-small text-ink", className)} {...props} />
    </div>
  );
}

const TableHeader = ({ className, ...props }: ComponentProps<"thead">) => (
  <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-sand", className)} {...props} />
);
const TableBody = ({ className, ...props }: ComponentProps<"tbody">) => (
  <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
);
const TableFooter = ({ className, ...props }: ComponentProps<"tfoot">) => (
  <tfoot data-slot="table-footer" className={cn("border-t border-sand font-semibold", className)} {...props} />
);

function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr data-slot="table-row" className={cn("border-b border-sand transition-colors hover:bg-cream data-[state=selected]:bg-sand", className)} {...props} />;
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
  return <th data-slot="table-head" className={cn("h-12 px-4 text-start align-middle text-caption font-semibold whitespace-nowrap text-stone", className)} {...props} />;
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("px-4 py-2 align-middle", className)} {...props} />;
}

function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-4 text-caption text-stone", className)} {...props} />;
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow };
