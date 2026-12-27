import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import styles from "./sell.module.css";

// The seller journey (kit /sell): three numbered steps on column lines, then what happens after the check.
export function SellProcess() {
  const p = copy.sell.process;
  return (
    <>
      <ol className={styles.cols} aria-label={p.title}>
        {p.steps.map((step, i) => (
          <li key={step.title} className={styles.item}>
            <span className={styles.n}>{toPersianDigits(i + 1)}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            {"soon" in step && step.soon && <span className={styles.pill}>{p.soon}</span>}
          </li>
        ))}
      </ol>
      <div className={styles.group}>
        <p className={styles.label}>{copy.sell.outcomesLabel}</p>
        <div className={styles.cols}>
          {p.outcomes.map((o) => (
            <div key={o.title} className={styles.item}>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
