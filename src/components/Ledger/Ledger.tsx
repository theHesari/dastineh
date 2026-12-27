import styles from "./Ledger.module.css";

type Figure = { label: string; value: string; note?: string };

// F-21.R3: the business at a glance as one ruled row of figures — no cards (kit «مدیریت»).
export function Ledger({ figures }: { figures: Figure[] }) {
  return (
    <dl className={styles.ledger} style={{ "--n": figures.length } as React.CSSProperties}>
      {figures.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd className={styles.value}><bdi>{f.value}</bdi></dd>
          {f.note && <dd className={styles.note}>{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}
