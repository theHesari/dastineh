import type { ReactNode } from "react";
import styles from "./EmptyState.module.css";

export function EmptyState({ text, actions }: { text: string; actions?: ReactNode }) {
  return (
    <div className={`${styles.empty} on-sand`}>
      <p>{text}</p>
      {actions}
    </div>
  );
}
