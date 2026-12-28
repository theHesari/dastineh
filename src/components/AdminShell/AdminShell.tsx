import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Seal } from "../Seal/Seal";
import { AdminNav, NavLinks } from "./AdminNav";

type Item = { href: string; label: string };
type Props = { brand: string; navLabel: string; items: Item[]; signOut: ReactNode; children: ReactNode };

// Ink and paper for work; the accent only in the brand mark (kit «مدیریت»).
const side = [
  "grid gap-4 border-b border-dust bg-cream px-(--gutter) py-4",
  "md:sticky md:top-0 md:h-svh md:grid-rows-[auto_1fr_auto] md:content-start md:gap-8 md:border-e md:border-b-0 md:px-6 md:py-8",
].join(" ");
// Section titles in the work area are body 600; `.adminTools` = the buttons above an admin table (exports).
const main = [
  "grid min-w-0 content-start gap-16 px-(--gutter) pt-8 pb-16 md:px-16 md:pt-16",
  "[&_h2]:mb-4 [&_h2]:text-(length:--text-body)",
  "[&_.adminTools]:flex [&_.adminTools]:flex-wrap [&_.adminTools]:justify-end [&_.adminTools]:gap-4",
].join(" ");

// F-21.R2 (kit «مدیریت»): the admin app's own frame — brand and side navigation on the start side, the work area beside it.
// Phones: the navigation becomes a scrolling row above the content.
export function AdminShell({ brand, navLabel, items, signOut, children }: Props) {
  return (
    <div className="grid min-h-svh grid-cols-[minmax(0,1fr)] text-start md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className={side}>
        <Link className="flex min-h-11 items-center gap-4 font-semibold text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" href="/admin">
          <Seal label={brand} size={32} /><span>{brand}</span>
        </Link>
        <Suspense fallback={<NavLinks items={items} label={navLabel} />}><AdminNav items={items} label={navLabel} /></Suspense>
        <div>{signOut}</div>
      </aside>
      <main className={main}>{children}</main>
    </div>
  );
}
