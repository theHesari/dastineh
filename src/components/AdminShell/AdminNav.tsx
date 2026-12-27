"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

// A scrolling row on phones, a column from 900px; the current section on paper with a sand hairline (never the accent).
const link = [
  "flex min-h-11 items-center rounded-control px-4 text-(length:--text-small) whitespace-nowrap text-ink no-underline",
  "transition-colors duration-200 ease-[ease] hover:bg-sand",
  "aria-[current=page]:bg-paper aria-[current=page]:font-semibold aria-[current=page]:inset-ring aria-[current=page]:inset-ring-sand",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
].join(" ");

// The side navigation with the current section marked (reads the URL, so it streams inside a Suspense boundary).
export function AdminNav({ items, label }: { items: Item[]; label: string }) {
  const path = usePathname();
  const current = items.filter((i) => path === i.href || path.startsWith(`${i.href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return <NavLinks items={items} label={label} current={current} />;
}

export function NavLinks({ items, label, current }: { items: Item[]; label: string; current?: string }) {
  return (
    <nav aria-label={label} className="flex gap-1 overflow-x-auto md:grid md:content-start md:overflow-visible">
      {items.map((i) => <Link key={i.href} className={link} href={i.href} aria-current={i.href === current ? "page" : undefined}>{i.label}</Link>)}
    </nav>
  );
}
