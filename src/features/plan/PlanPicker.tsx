"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { COMMISSION, PLAN_FEE, type Plan } from "@/lib/plans";
import { choosePlan } from "./actions";
import styles from "./PlanPicker.module.css";

const P = copy.ops.plan;
const PLANS: Plan[] = ["studio", "pro"];

// F-17.R1 (kit «طرح من»): both plans side by side; the current one marked, the other switchable after a confirm.
export function PlanPicker({ current }: { current: Plan }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const pick = async (plan: Plan) => {
    if (!(await confirmAction({ title: P.confirm(P.names[plan]), body: P.note, confirm: P.confirmYes }))) return;
    start(async () => {
      if (await choosePlan(plan)) toast(P.changed(P.names[plan]));
      router.refresh();
    });
  };
  return (
    <div className={styles.wrap}>
      <ul className={styles.plans}>
        {PLANS.map((plan) => (
          <li key={plan} className={styles.plan} data-current={plan === current || undefined}>
            <strong>{P.names[plan]}</strong>
            <span className={styles.fee}>{P.monthly(formatToman(PLAN_FEE[plan]))}</span>
            <span className={styles.pct}>{P.commission(copy.ops.percent(toPersianDigits(COMMISSION[plan])))}</span>
            {plan === current
              ? <span className={styles.current}><Icon name="check" size={18} />{P.current}</span>
              : <Button variant="artistOutline" onClick={() => pick(plan)} disabled={pending}>{P.switchTo(P.names[plan])}</Button>}
          </li>
        ))}
      </ul>
      <p className={styles.note}>{P.note}</p>
    </div>
  );
}
