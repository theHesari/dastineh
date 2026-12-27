"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import styles from "./SiteHeader.module.css";

// also: other places that count as this section — a path prefix ("/occasions/") or a path with a query key
// ("/search?occasion"). Plain data, so the server can hand the list to this client island.
export type SectionLink = { href: string; label: string; also?: string[] };

const matches = (link: SectionLink, path: string, params: URLSearchParams, hash: string) => {
  const url = new URL(link.href, "http://x");
  const exact = url.pathname === path && [...url.searchParams].every(([k, v]) => params.get(k) === v) && (!url.hash || url.hash === hash);
  return exact || (link.also ?? []).some((a) => {
    const [p, key] = a.split("?");
    return key ? path === p && params.has(key) : path.startsWith(p);
  });
};

function List({ links, current = -1, onPick }: { links: SectionLink[]; current?: number; onPick?: (href: string) => void }) {
  return (
    <ul className={styles.links}>
      {links.map((l, i) => (
        <li key={l.href}>
          <Link href={l.href} aria-current={i === current ? "page" : undefined} onClick={() => onPick?.(l.href)}>{l.label}</Link>
        </li>
      ))}
    </ul>
  );
}

function Live({ links }: { links: SectionLink[] }) {
  const path = usePathname();
  const params = useSearchParams();
  const [hash, setHash] = useState("");
  // The hash is browser-only: read it after mount and whenever a section link is followed.
  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const current = links.findIndex((l) => matches(l, path, new URLSearchParams(params.toString()), hash));
  return <List links={links} current={current} onPick={(href) => setHash(new URL(href, "http://x").hash)} />;
}

// The header's second row (DESIGN-SYSTEM §6): the current section carries the 2px accent underline.
export function SectionLinks({ links }: { links: SectionLink[] }) {
  return <Suspense fallback={<List links={links} />}><Live links={links} /></Suspense>;
}
