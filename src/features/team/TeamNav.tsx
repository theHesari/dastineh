import Link from "next/link";
import { copy } from "@/copy";
import styles from "./team.module.css";

export function TeamNav() {
  const n = copy.team.nav;
  return (
    <nav className={styles.nav} aria-label={copy.team.title}>
      <Link href="/team/verifications">{n.verifications}</Link>
      <Link href="/team/reports">{n.reports}</Link>
      <Link href="/team/occasions">{n.occasions}</Link>
      <Link href="/team/wishes">{copy.wish.team.title}</Link>
    </nav>
  );
}
