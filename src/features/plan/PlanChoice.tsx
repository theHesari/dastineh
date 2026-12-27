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
import { cn } from "@/lib/utils";
import { fee, note, pct, plan as panel, plans } from "./styles";

// The picked panel takes the ink rule and says so in words; keyboard focus on its radio rings the whole panel.
const picked = "group/panel has-checked:border-ink has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-ink";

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
    <form action={action} className="grid w-full justify-items-start gap-8" noValidate>
      <fieldset className="m-0 grid min-w-0 gap-6 border-0 p-0" aria-describedby={state.error ? "plan-error" : undefined}>
        <legend className="visually-hidden p-0">{P.stepTitle}</legend>
        <div className={cn(plans, "sm:grid-cols-2")}>
          {PLANS.map((plan) => (
            <div key={plan} className={cn(panel, picked)}>
              <h3>{P.names[plan]}</h3>
              <span className={fee}>{P.monthly(formatToman(PLAN_FEE[plan]))}</span>
              <span className={pct}>{P.commission(copy.ops.percent(toPersianDigits(COMMISSION[plan])))}</span>
              <label className="inline-flex min-h-12 cursor-pointer items-center gap-2 text-small font-semibold">
                <input type="radio" name="plan" value={plan} className="m-0 size-5 accent-ink" />
                <span>{P.names[plan]}</span>
                <span className="hidden group-has-checked/panel:inline"><Icon name="check" size={16} /> {P.chosen}</span>
              </label>
            </div>
          ))}
          <p className={cn(note, "sm:col-span-full")}>{P.note}</p>
        </div>
      </fieldset>
      {state.error && <p id="plan-error" role="alert" className="m-0 flex items-center gap-1 text-caption text-error"><Icon name="error" size={16} /> {P.required}</p>}
      <Button type="submit" variant="artist" disabled={pending}>{P.continue}</Button>
    </form>
  );
}
