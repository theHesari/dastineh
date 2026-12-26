"use client";
import { useActionState } from "react";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { sendWish, type WishState } from "./actions";
import { WISH_MAX } from "./validate";
import styles from "./WishForm.module.css";

// F-02.R13: one outline button — the landing's only primary is the search (Brand §5 rule 2).
export function WishForm() {
  const [state, action, pending] = useActionState<WishState, FormData>(sendWish, {});
  const w = copy.wish;
  if (state.status === "saved") return <div className={styles.form}><Alert tone="success" title={w.sent} /></div>;
  const err = state.errors;
  return (
    <form action={action} className={styles.form} noValidate>
      {state.status === "limited" && <Alert tone="warning" title={w.limited} />}
      <Field id="wish-body" label={w.body} error={err?.body ? w.errors.body[err.body] : null}>
        <textarea id="wish-body" name="body" rows={3} maxLength={WISH_MAX} placeholder={w.bodyPh} defaultValue={state.values?.body} />
      </Field>
      <Field id="wish-phone" label={w.phone} optional={copy.artist.form.optional} hint={w.phoneHint} error={err?.phone ? w.errors.phone[err.phone] : null}>
        <input id="wish-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue={state.values?.phone} />
      </Field>
      <Button type="submit" variant="outline" disabled={pending}>{w.send}</Button>
    </form>
  );
}
