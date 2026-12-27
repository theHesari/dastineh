import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button-variants";
import { uiLabels } from "./labels";

// Page numbers as 48px text buttons; the current page is filled ink with paper digits (a choice, not the accent).
// «قبلی» sits at the inline start with its chevron pointing there (right in RTL); «بعدی» at the end (left in RTL).
function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return <nav data-slot="pagination" aria-label={uiLabels.pages} className={cn("flex w-full justify-center", className)} {...props} />;
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex flex-wrap items-center gap-1", className)} {...props} />;
}

const PaginationItem = (props: ComponentProps<"li">) => <li data-slot="pagination-item" {...props} />;

type PaginationLinkProps = { isActive?: boolean } & ComponentProps<"a">;

// A plain <a>; for client-side navigation, give a next/link the same classes via buttonVariants.
function PaginationLink({ className, isActive, ...props }: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        buttonVariants({ variant: "text", size: "icon" }),
        "text-small hover:no-underline hover:bg-cream",
        isActive && "bg-ink text-paper hover:bg-ink",
        className,
      )}
      {...props}
    />
  );
}

function PaginationPrevious({ className, children = uiLabels.pagePrev, ...props }: ComponentProps<"a">) {
  return (
    <a data-slot="pagination-previous" className={cn(buttonVariants({ variant: "text" }), "gap-1", className)} {...props}>
      <ChevronLeftIcon strokeWidth={1.5} className="rtl:rotate-180" aria-hidden />
      <span>{children}</span>
    </a>
  );
}

function PaginationNext({ className, children = uiLabels.pageNext, ...props }: ComponentProps<"a">) {
  return (
    <a data-slot="pagination-next" className={cn(buttonVariants({ variant: "text" }), "gap-1", className)} {...props}>
      <span>{children}</span>
      <ChevronRightIcon strokeWidth={1.5} className="rtl:rotate-180" aria-hidden />
    </a>
  );
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="pagination-ellipsis" aria-hidden className={cn("flex size-12 items-center justify-center text-stone", className)} {...props}>
      <MoreHorizontalIcon className="size-5" strokeWidth={1.5} />
      <span className="sr-only">{uiLabels.morePages}</span>
    </span>
  );
}

export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious };
