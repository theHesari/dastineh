import { copy } from "@/copy";
import styles from "./SellTerms.module.css";

// Terms and policies (owner request, replaces the price box): plans, shipping, settlement, returns, review.
// Content only: /sell puts it in a margin Section.
export function SellTerms() {
  const t = copy.sell.terms;
  return (
    <div className={styles.terms}>
      <div className={styles.block}>
        <h3>{t.plansTitle}</h3>
        <div className={styles.plans}>
          {t.plans.map((plan) => (
            <div key={plan.name} className={styles.plan}>
              <p className={styles.planName}>{plan.name}</p>
              <p className={styles.amount}>{plan.monthly} <span>{t.perMonth}</span></p>
              <p className={styles.pct}>{t.commission(plan.pct)}</p>
            </div>
          ))}
        </div>
        <p className={styles.note}>{t.plansNote}</p>
      </div>
      <div className={styles.items}>
        {t.items.map((item) => (
          <div key={item.title} className={styles.item}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
