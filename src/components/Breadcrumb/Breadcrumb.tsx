import Link from "next/link";
import { Fragment } from "react";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";
import styles from "./Breadcrumb.module.css";

export type Crumb = { label: string; href?: string };

// Product, artist and search pages (DESIGN-SYSTEM §6). The last item is the current page: ink, not a link.
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label={copy.common.breadcrumb} className={[styles.crumbs, className].filter(Boolean).join(" ")}>
      <ol className={styles.list}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={`${i}-${c.label}`}>
              <li>
                {last || !c.href ? <bdi aria-current={last ? "page" : undefined}>{c.label}</bdi> : <Link href={c.href}><bdi>{c.label}</bdi></Link>}
              </li>
              {!last && <li aria-hidden="true"><Icon name="chevron" size={16} /></li>}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
