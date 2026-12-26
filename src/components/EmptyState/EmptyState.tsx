import type { ReactNode } from "react";
import styles from "./EmptyState.module.css";

export function EmptyState({ text, actions, illustration }: { text: string; actions?: ReactNode; illustration?: "unboxing" }) {
  return (
    <div className={`${styles.empty} on-sand`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static decorative SVG */}
      {illustration && <img className={styles.art} src={`/illustrations/${illustration}.svg`} alt="" width={1024} height={768} />}
      <p>{text}</p>
      {actions}
    </div>
  );
}
