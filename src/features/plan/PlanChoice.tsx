"use client";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { toast } from "@/features/feedback/toast";
import { COMMISSION, PLAN_FEE, type Plan } from "@/lib/plans";
import { choosePlanFirst, type PlanStepState } from "./actions";
import picker from "./PlanPicker.module.css";
import styles from "./PlanChoice.module.css";

const P = copy.ops.plan;
const PLANS: Plan[] = ["studio", "pro"];

// F-17.R14 (kit «انتخاب طرح»): the two «طرح من» panels as radios — nothing picked until the artist picks — and the
// one indigo primary «ادامه». Without a pick the step says so under the panels; with one it says which plan was
// recorded, and the action's own render (revalidatePath) replaces the step with what comes next — this component is
// gone by then, so the toast is raised inside the submit.
export function PlanChoice() {
  const [state, action, pending] = useActionState<PlanStepState, FormData>(async (prev, form) => {
    const result = await choosePlanFirst(prev, form);
    if (result.saved) toast(P.picked(P.names[result.saved]));
    return result;
  }, {});
  return (
    <form action={action} className={styles.form} noValidate>
      <fieldset className={styles.group} aria-describedby={state.error ? "plan-error" : undefined}>
        <legend className="visually-hidden">{P.stepTitle}</legend>
        <div className={`${picker.plans} ${styles.two}`}>
          {PLANS.map((plan) => (
            <div key={plan} className={`${picker.plan} ${styles.panel}`}>
              <h3>{P.names[plan]}</h3>
              <span className={picker.fee}>{P.monthly(formatToman(PLAN_FEE[plan]))}</span>
              <span className={picker.pct}>{P.commission(copy.ops.percent(toPersianDigits(COMMISSION[plan])))}</span>
              <label className={styles.radio}>
                <input type="radio" name="plan" value={plan} />
                <span>{P.names[plan]}</span>
                <span className={styles.chosen}><Icon name="check" size={16} /> {P.chosen}</span>
              </label>
            </div>
          ))}
          <p className={picker.note}>{P.note}</p>
        </div>
      </fieldset>
      {state.error && <p id="plan-error" role="alert" className={styles.error}><Icon name="error" size={16} /> {P.required}</p>}
      <Button type="submit" variant="artist" disabled={pending}>{P.continue}</Button>
    </form>
  );
}
