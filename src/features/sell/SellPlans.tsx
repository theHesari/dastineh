import type { ReactNode } from "react";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { START_HREF } from "./SellHero";
import { cols } from "./SellProcess";

// The page's one band (DESIGN-SYSTEM §10, owner's pick «الف»): full width in indigo-tint, 96px above and below (64 on
// phones), holding the plans' margin section.
export function PlansBand({ children }: { children: ReactNode }) {
  return <div className="mt-(--section) bg-indigo-tint py-24 max-sm:py-16 [&>section]:pt-0">{children}</div>;
}

// F-17 on /sell: the two plans as paper panels on the band; the note sits at the foot of the third column.
export function SellPlans() {
  const t = copy.sell.terms;
  return (
    <div className={cols}>
      {t.plans.map((plan) => (
        <div key={plan.name} className="grid content-start justify-items-start gap-4 bg-paper p-6">
          <h3>{plan.name}</h3>
          <p className="text-lead font-semibold tabular-nums">
            <bdi>{plan.monthly}</bdi><small className="ms-1 text-caption font-normal text-stone">{t.perMonth}</small>
          </p>
          <p className="text-small text-stone">{t.commission(plan.pct)}</p>
          <Button variant="secondary" href={START_HREF} className="mt-2">{copy.sell.choosePlan}</Button>
        </div>
      ))}
      <p className="self-end text-caption text-stone">{t.plansNote}</p>
    </div>
  );
}

// Terms and policies: shipping, settlement, returns, review — label │ text rows with sand hairlines.
export function SellRules() {
  return (
    <div className="grid border-t border-sand">
      {copy.sell.terms.items.map((item) => (
        <div key={item.title} className="grid gap-2 border-b border-sand py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-(--gutter)">
          <h3>{item.title}</h3>
          <p className="text-stone">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
