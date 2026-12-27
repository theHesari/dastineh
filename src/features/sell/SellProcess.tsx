import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { cn } from "@/lib/utils";

// Three columns of the 9-column content, on column lines; phones stack them.
export const cols = "m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-3 sm:gap-x-(--gutter)";
const quiet = "text-small text-stone";
// The line after each number runs to the next step; the last is dashed (that step is «به‌زودی»). Phones: no line.
const line = "after:h-px after:flex-1 after:bg-ink max-sm:after:hidden";
const dashed = "after:h-0 after:border-0 after:border-t after:border-dashed after:border-dust after:bg-transparent";

// The seller journey (DESIGN-SYSTEM §10, owner's pick «الف»): the three steps as a horizontal numbered timeline, then
// what happens after the check.
export function SellProcess() {
  const p = copy.sell.process;
  return (
    <>
      <ol className={cn(cols, "gap-y-6")} aria-label={p.title}>
        {p.steps.map((step, i) => (
          <li key={step.title} className="grid content-start justify-items-start gap-2">
            <span className={cn("flex w-full items-center gap-2 text-lead font-semibold tabular-nums", line, i === p.steps.length - 1 && dashed)}>
              {toPersianDigits(i + 1)}
            </span>
            <h3>{step.title}</h3>
            <p className={quiet}>{step.body}</p>
            {"soon" in step && step.soon && (
              <span className="inline-flex h-6 items-center rounded-full bg-sand px-2 text-caption leading-none text-ink">{p.soon}</span>
            )}
          </li>
        ))}
      </ol>
      <div className="grid gap-2">
        <p className="text-small font-semibold">{copy.sell.outcomesLabel}</p>
        <div className={cols}>
          {p.outcomes.map((o) => (
            <div key={o.title} className="grid content-start gap-1">
              <h3>{o.title}</h3>
              <p className={quiet}>{o.body}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
