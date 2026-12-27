"use client";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { reportListing, type ReportState } from "./actions";
import styles from "./ReportListing.module.css";

// F-15: a quiet link that opens a one-step reason form; never a second primary (F-06.R12).
export function ReportListing({ workId }: { workId: string }) {
  const [state, action, pending] = useActionState<ReportState, FormData>(reportListing, "idle");
  const r = copy.report;
  if (state === "saved") return <p role="status" className={styles.sent}>{r.sent}</p>;
  return (
    <details className={styles.report}>
      <summary>{r.link}</summary>
      <form action={action} className={styles.form}>
        <input type="hidden" name="workId" value={workId} />
        <fieldset>
          <legend>{r.legend}</legend>
          {(Object.keys(r.reasons) as (keyof typeof r.reasons)[]).map((key) => (
            <label key={key} className={styles.reason}>
              <input type="radio" name="reason" value={key} required /> {r.reasons[key]}
            </label>
          ))}
        </fieldset>
        {state === "invalid" && <p role="alert" className={styles.failed}>{r.failed}</p>}
        <Button type="submit" variant="text" disabled={pending}>{r.send}</Button>
      </form>
    </details>
  );
}
