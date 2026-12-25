import type { ReactNode } from "react";
import { Seal } from "../Seal/Seal";
import styles from "./Notice.module.css";

// Calm full-page message: payment-unavailable and not-found (PRODUCT-SPEC §E.4).
export function Notice({ title, body, actions }: { title: string; body: string; actions: ReactNode }) {
  return (
    <main className={styles.notice}>
      <Seal size={56} />
      <h1>{title}</h1>
      <p>{body}</p>
      <div className={styles.actions}>{actions}</div>
    </main>
  );
}
