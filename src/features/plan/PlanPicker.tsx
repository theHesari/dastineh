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
import { cn } from "@/lib/utils";
import { fee, note, pct, plan as panel, plans } from "./styles";

const P = copy.ops.plan;
const PLANS: Plan[] = ["studio", "pro"];

// F-17.R1 (kit «طرح من»): both plans side by side as /sell shows them; the current one under the ink rule and marked
// in words, the other switchable after a confirm.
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
    <ul className={plans}>
      {PLANS.map((plan) => (
        <li key={plan} className={cn(panel, "data-current:border-ink")} data-current={plan === current || undefined}>
          <h3>{P.names[plan]}</h3>
          <span className={fee}>{P.monthly(formatToman(PLAN_FEE[plan]))}</span>
          <span className={pct}>{P.commission(copy.ops.percent(toPersianDigits(COMMISSION[plan])))}</span>
          {plan === current
            ? <span className="inline-flex min-h-12 items-center gap-2 text-small font-semibold"><Icon name="check" size={20} />{P.current}</span>
            : <Button variant="secondary" onClick={() => pick(plan)} disabled={pending}>{P.switchTo(P.names[plan])}</Button>}
        </li>
      ))}
      <li className={note}>{P.note}</li>
    </ul>
  );
}
