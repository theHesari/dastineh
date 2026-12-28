import type { ReactNode } from "react";
import { Button } from "../Button/Button";

type Props = { id: string; title: string; sub?: string; more?: { href: string; label: string }; children: ReactNode };

// Margin section (DESIGN-SYSTEM §3, owner's pick): on wide screens the title, its lead and «بیشتر ببینید» live in the
// start 3 columns and stay in view while the section scrolls past; the content takes the other 9, both on the same top
// line. Below 900px the title block sits above the content.
export function Section({ id, title, sub, more, children }: Props) {
  return (
    <section id={id} className="container grid gap-y-8 pt-(--section) pb-0 text-start md:grid-cols-12 md:items-start md:gap-x-(--gutter)" aria-labelledby={`${id}-title`}>
      <div className="grid content-start justify-items-start gap-2 border-t-2 border-ink pt-4 md:sticky md:top-8 md:col-span-3">
        <h2 id={`${id}-title`}>{title}</h2>
        {sub && <p className="text-body leading-[1.8] text-stone">{sub}</p>}
        {more && <Button variant="text" icon="arrow" href={more.href} className="mt-2 px-0">{more.label}</Button>}
      </div>
      <div className="grid min-w-0 justify-items-start gap-16 *:w-full md:col-span-9">{children}</div>
    </section>
  );
}
