import Link from "next/link";
import { copy } from "@/copy";
import { cn } from "@/lib/utils";
import { Seal } from "../Seal/Seal";

export type FooterColumn = { title: string; links: { href: string; label: string }[] };

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// The public site's footer (kit demo): a sand rule, the seal, «دستینه» and the tagline on 6 columns, then one column per
// part of the site on 2 each; phones: two columns per row.
export function SiteFooter({ columns }: { columns: FooterColumn[] }) {
  const c = copy.common;
  return (
    <footer className="mt-(--section) border-t border-sand pt-16 pb-8">
      <div className="container grid grid-cols-12 gap-x-(--gutter) gap-y-8">
        <div className="col-span-6 grid content-start justify-items-start gap-2 max-sm:col-span-full">
          <Link className={cn("inline-flex min-h-12 items-center gap-2 text-ink no-underline", ring)} href="/">
            <Seal label={c.name} tone="ink" size={32} />
            <span className="font-display text-lead leading-none font-extrabold" aria-hidden="true">{c.name}</span>
          </Link>
          <p className="caption">{c.brandLine}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} className="col-span-2 max-sm:col-span-6" aria-labelledby={`foot-${col.title}`}>
            <h2 id={`foot-${col.title}`} className="mb-2 font-sans text-small leading-[1.7] font-semibold">{col.title}</h2>
            <ul className="m-0 list-none p-0">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link className={cn("block py-1 text-small leading-[1.7] text-stone no-underline hover:text-ink hover:underline hover:underline-offset-4", ring)} href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <p className="caption col-span-full max-w-none border-t border-sand pt-6">{c.footer.base}</p>
      </div>
    </footer>
  );
}
