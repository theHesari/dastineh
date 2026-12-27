import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { START_HREF } from "./SellHero";
import styles from "./sell.module.css";

// F-17 on /sell (kit): the two plans as square panels under a 2px ink rule; the note sits in the third column.
export function SellPlans() {
  const t = copy.sell.terms;
  return (
    <div className={styles.cols}>
      {t.plans.map((plan) => (
        <div key={plan.name} className={`${styles.item} ${styles.plan}`}>
          <h3>{plan.name}</h3>
          <p className={styles.price}><bdi>{plan.monthly}</bdi><small>{t.perMonth}</small></p>
          <p>{t.commission(plan.pct)}</p>
          <Button variant="secondary" href={START_HREF}>{copy.sell.choosePlan}</Button>
        </div>
      ))}
      <p className={styles.note}>{t.plansNote}</p>
    </div>
  );
}

// Terms and policies: shipping, settlement, returns, review — label │ text rows.
export function SellRules() {
  return (
    <div className={styles.rows}>
      {copy.sell.terms.items.map((item) => (
        <div key={item.title} className={styles.row}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}
