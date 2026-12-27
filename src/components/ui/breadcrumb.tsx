import { ChevronLeftIcon, MoreHorizontalIcon } from "lucide-react";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { uiLabels } from "./labels";

// DESIGN-SYSTEM §6: caption, stone, chevron separators, the current item in ink; 32px under the header (page's job).
// The chevron points along the reading direction: left in RTL (and mirrors to the right in an LTR block).
function Breadcrumb({ "aria-label": label = uiLabels.breadcrumb, ...props }: ComponentProps<"nav">) {
  return <nav data-slot="breadcrumb" aria-label={label} {...props} />;
}

function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return <ol data-slot="breadcrumb-list" className={cn("flex flex-wrap items-center gap-2 text-caption text-stone", className)} {...props} />;
}

function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-1", className)} {...props} />;
}

function BreadcrumbLink({ asChild, className, ...props }: ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a";
  return <Comp data-slot="breadcrumb-link" className={cn("text-stone no-underline transition-colors hover:text-ink hover:underline", className)} {...props} />;
}

function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="breadcrumb-page" aria-current="page" className={cn("text-ink", className)} {...props} />;
}

function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<"li">) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden className={cn("[&>svg]:size-4", className)} {...props}>
      {children ?? <ChevronLeftIcon strokeWidth={1.5} className="ltr:rotate-180" />}
    </li>
  );
}

function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="breadcrumb-ellipsis" className={cn("flex size-6 items-center justify-center", className)} {...props}>
      <MoreHorizontalIcon className="size-4" strokeWidth={1.5} aria-hidden />
      <span className="sr-only">{uiLabels.more}</span>
    </span>
  );
}

export { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator };
