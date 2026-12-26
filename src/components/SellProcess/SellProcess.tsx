import { copy } from "@/copy";
import { Icon, type IconName } from "../Icon/Icon";
import { Seal } from "../Seal/Seal";
import styles from "./SellProcess.module.css";

const stepIcons: IconName[] = ["user", "image", "spark"];

// The seller journey as a flow (owner request: a real process, not numbers): three steps, then two outcomes.
export function SellProcess() {
  const p = copy.sell.process;
  return (
    <section className={`container ${styles.section}`} aria-labelledby="sell-process">
      <h2 id="sell-process">{p.title}</h2>
      <ol className={styles.flow} aria-label={p.title}>
        {p.steps.map((step, i) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.icon}><Icon name={stepIcons[i]} size={24} /></span>
            <h3>
              {step.title}
              {"soon" in step && step.soon && <span className={styles.soon}>{p.soon}</span>}
            </h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
      <div className={styles.outcomes}>
        <div className={styles.outcome}>
          <span className={styles.icon}><Icon name="check" size={24} /></span>
          <h3>{p.outcomes[0].title}</h3>
          <p>{p.outcomes[0].body}</p>
        </div>
        <div className={styles.outcome}>
          <span className={styles.icon}><Seal size={24} tone="ink" /></span>
          <h3>{p.outcomes[1].title}</h3>
          <p>{p.outcomes[1].body}</p>
        </div>
      </div>
    </section>
  );
}
