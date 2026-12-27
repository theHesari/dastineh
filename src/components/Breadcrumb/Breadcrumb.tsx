import Link from "next/link";
import { Fragment } from "react";
import {
  Breadcrumb as Crumbs, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { copy } from "@/copy";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";

export type Crumb = { label: string; href?: string };

// Product, artist and search pages (DESIGN-SYSTEM §6): caption, stone, chevron separators, the current item in ink;
// 32px under the header. The last item is the current page: ink, not a link.
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <Crumbs aria-label={copy.common.breadcrumb} className={cn("pt-8", className)}>
      <BreadcrumbList className="gap-x-2 gap-y-1 leading-[1.6]">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={`${i}-${c.label}`}>
              <BreadcrumbItem className="min-w-0 gap-2">
                {last ? (
                  <BreadcrumbPage className="wrap-anywhere"><bdi>{c.label}</bdi></BreadcrumbPage>
                ) : c.href ? (
                  <BreadcrumbLink asChild className="text-inherit underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                    <Link href={c.href}><bdi>{c.label}</bdi></Link>
                  </BreadcrumbLink>
                ) : <bdi>{c.label}</bdi>}
              </BreadcrumbItem>
              {!last && <BreadcrumbSeparator><Icon name="chevron" size={16} /></BreadcrumbSeparator>}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Crumbs>
  );
}
