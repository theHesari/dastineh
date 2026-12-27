import Link from "next/link";
import { copy } from "@/copy";
import { Seal } from "../Seal/Seal";
import styles from "./SiteFooter.module.css";

export type FooterColumn = { title: string; links: { href: string; label: string }[] };

// The public site's footer (kit demo): seal, «دستینه» and the tagline, then one column per part of the site.
export function SiteFooter({ columns }: { columns: FooterColumn[] }) {
  const c = copy.common;
  return (
    <footer className={styles.foot}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Link className={styles.mark} href="/">
            <Seal label={c.name} tone="ink" size={32} />
            <span className={styles.word} aria-hidden="true">{c.name}</span>
          </Link>
          <p className="caption">{c.brandLine}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} className={styles.col} aria-labelledby={`foot-${col.title}`}>
            <h2 id={`foot-${col.title}`}>{col.title}</h2>
            <ul>{col.links.map((l) => <li key={l.href + l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
        ))}
        <p className={`caption ${styles.base}`}>{c.footer.base}</p>
      </div>
    </footer>
  );
}
