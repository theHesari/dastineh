import { copy } from "@/copy";
import { FormHead } from "@/features/dashboard/FormPage";
import { PlanChoice } from "./PlanChoice";

// F-17.R14: the plan step, shown in place — on the first-work screen and on «حساب من» — until the artist has chosen.
// In place rather than its own address: the browser's router remembers where a page once redirected (during sign-up
// /dashboard/works/new redirected to the story step) and would replay that on the way back from a separate step page.
export function PlanStep() {
  const P = copy.ops.plan;
  return (
    <>
      <FormHead title={P.stepTitle} sub={P.stepSub} />
      <PlanChoice />
    </>
  );
}
