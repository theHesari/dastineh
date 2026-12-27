"use client";
import { useActionState, useState } from "react";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import type { WishKind } from "@/types/wish";
import { sendWish, type WishState } from "./actions";
import { WISH_MAX } from "./validate";
import styles from "./WishForm.module.css";

// F-02.R13 / F-03.R14 (owner's pick 2026-12-27): one rounded line like the search, with «بفرستید» inside (outline: the
// page's one primary is elsewhere). Buyers add a number only if they want; artists' questions ask for it.
export function WishForm({ kind }: { kind: WishKind }) {
  const [state, action, pending] = useActionState<WishState, FormData>(sendWish, {});
  const w = copy.wish;
  const k = w[kind];
  const [askPhone, setAskPhone] = useState(kind === "question" || Boolean(state.values?.phone));
  if (state.status === "saved") return <div className={styles.form}><Alert tone="success" title={k.sent} /></div>;
  const err = state.errors;
  const showPhone = askPhone || Boolean(err?.phone);
  const question = kind === "question";
  const phone = showPhone ? (
    <Field id={`${kind}-phone`} label={w.phone} hint={question ? undefined : w.phoneHint} error={err?.phone ? w.errors.phone[err.phone] : null}>
      <input id={`${kind}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue={state.values?.phone} />
    </Field>
  ) : (
    <button type="button" className={styles.more} onClick={() => setAskPhone(true)}>+ {w.addPhone}</button>
  );
  return (
    <form action={action} className={styles.form} noValidate>
      <input type="hidden" name="kind" value={kind} />
      {state.status === "limited" && <Alert tone="warning" title={w.limited} />}
      {/* An artist's question needs the number, so it comes first; a buyer adds one only if they want (after the line). */}
      {question && phone}
      <div className={styles.line}>
        <label htmlFor={`${kind}-body`} className="visually-hidden">{k.body}</label>
        <input id={`${kind}-body`} name="body" maxLength={WISH_MAX} placeholder={k.bodyPh} defaultValue={state.values?.body}
          aria-invalid={err?.body ? true : undefined} aria-describedby={err?.body ? `${kind}-body-error` : undefined} />
        <Button type="submit" variant={question ? "artistOutline" : "outline"} disabled={pending} className={styles.send}>{w.send}</Button>
      </div>
      {err?.body && <span id={`${kind}-body-error`} className={styles.error} role="alert"><Icon name="error" size={16} />{w.errors.body[err.body]}</span>}
      {!question && phone}
    </form>
  );
}
