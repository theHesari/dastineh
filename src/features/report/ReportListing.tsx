"use client";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { copy } from "@/copy";
import { reportListing, type ReportState } from "./actions";

// F-15: a quiet link that opens a one-step reason form; never a second primary (F-06.R12). A native disclosure (the
// accordion's rows and chevron would make it loud); the reasons are ui/radio-group.
export function ReportListing({ workId }: { workId: string }) {
  const [state, action, pending] = useActionState<ReportState, FormData>(reportListing, "idle");
  const r = copy.report;
  if (state === "saved") return <p role="status" className="text-small leading-[1.8] text-success">{r.sent}</p>;
  return (
    <details className="w-full text-small leading-[1.8]">
      <summary className="inline-flex min-h-11 cursor-pointer items-center text-stone underline">{r.link}</summary>
      <form action={action} className="grid justify-items-start gap-4 pt-4">
        <input type="hidden" name="workId" value={workId} />
        <fieldset className="m-0 grid min-w-0 gap-1 border-0 p-0">
          <legend className="mb-2 p-0 font-semibold">{r.legend}</legend>
          <RadioGroup name="reason" required className="gap-1">
            {(Object.keys(r.reasons) as (keyof typeof r.reasons)[]).map((key) => (
              <label key={key} className="flex min-h-11 cursor-pointer items-center gap-2">
                <RadioGroupItem value={key} /> {r.reasons[key]}
              </label>
            ))}
          </RadioGroup>
        </fieldset>
        {state === "invalid" && <p role="alert" className="text-error">{r.failed}</p>}
        <Button type="submit" variant="text" disabled={pending}>{r.send}</Button>
      </form>
    </details>
  );
}
