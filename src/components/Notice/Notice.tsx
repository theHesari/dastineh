import type { ReactNode } from "react";
import styles from "./Notice.module.css";

type Props = { title: string; body: string; actions: ReactNode; illustration: "lost" | "spill" | "waiting" };

// Calm full-page message for 404, errors and payment-unavailable: an Open Doodles drawing (CC0, self-hosted),
// then title, text and actions kept close together (F-20).
export function Notice({ title, body, actions, illustration }: Props) {
  return (
    <main className={`container ${styles.notice}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static decorative SVG */}
      <img className={styles.art} src={`/illustrations/${illustration}.svg`} alt="" width={1024} height={768} />
      <div className={styles.text}>
        <h1>{title}</h1>
        <p>{body}</p>
      </div>
      <div className={styles.actions}>{actions}</div>
    </main>
  );
}
