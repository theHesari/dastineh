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

const form = "grid w-full max-w-[560px] justify-items-start gap-4 text-start [&>div]:w-full";
// The approved search shape (F-02.R1b): one rounded box, the button resting inside it; an error turns its line red.
// The input draws no focus of its own (controls.css is unlayered, hence the !): the whole line shows it.
const line = [
  "flex min-h-14 items-center gap-2 rounded-full border border-dust bg-paper p-1 ps-4 transition-[border-color] duration-(--t-quick) ease-[ease]",
  "hover:border-stone focus-within:border-ink focus-within:shadow-[inset_0_0_0_1px_var(--ink)] has-[input[aria-invalid]]:border-error",
  "[&_input]:min-h-11 [&_input]:w-0 [&_input]:min-w-0 [&_input]:flex-1 [&_input]:border-0 [&_input]:bg-transparent [&_input]:p-0 [&_input]:text-ink",
  "[&_input]:[font:400_var(--text-body)/1.6_var(--font-ui)] [&_input]:placeholder:text-stone [&_input]:focus-visible:shadow-none! [&_input]:focus-visible:outline-none!",
].join(" ");

// F-02.R13 / F-03.R14 (owner's pick 2026-12-27): one rounded line like the search, with «بفرستید» inside (outline: the
// page's one primary is elsewhere). Buyers add a number only if they want; artists' questions ask for it.
export function WishForm({ kind }: { kind: WishKind }) {
  const [state, action, pending] = useActionState<WishState, FormData>(sendWish, {});
  const w = copy.wish;
  const k = w[kind];
  const [askPhone, setAskPhone] = useState(kind === "question" || Boolean(state.values?.phone));
  if (state.status === "saved") return <div className={form}><Alert tone="success" title={k.sent} /></div>;
  const err = state.errors;
  const showPhone = askPhone || Boolean(err?.phone);
  const question = kind === "question";
  const phone = showPhone ? (
    <Field id={`${kind}-phone`} label={w.phone} hint={question ? undefined : w.phoneHint} error={err?.phone ? w.errors.phone[err.phone] : null}>
      <input id={`${kind}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue={state.values?.phone} />
    </Field>
  ) : (
    <button type="button" className="min-h-11 cursor-pointer border-0 bg-transparent p-0 font-sans text-small leading-[1.8] font-normal text-stone hover:text-ink" onClick={() => setAskPhone(true)}>+ {w.addPhone}</button>
  );
  return (
    <form action={action} className={form} noValidate>
      <input type="hidden" name="kind" value={kind} />
      {state.status === "limited" && <Alert tone="warning" title={w.limited} />}
      {/* An artist's question needs the number, so it comes first; a buyer adds one only if they want (after the line). */}
      {question && phone}
      <div className={line}>
        <label htmlFor={`${kind}-body`} className="visually-hidden">{k.body}</label>
        <input id={`${kind}-body`} name="body" maxLength={WISH_MAX} placeholder={k.bodyPh} defaultValue={state.values?.body}
          aria-invalid={err?.body ? true : undefined} aria-describedby={err?.body ? `${kind}-body-error` : undefined} />
        <Button type="submit" variant={question ? "artistOutline" : "outline"} disabled={pending} className="min-h-[46px] min-w-0 rounded-full px-6 sm:min-w-0">{w.send}</Button>
      </div>
      {err?.body && <span id={`${kind}-body-error`} className="flex items-center gap-1 text-caption text-error" role="alert"><Icon name="error" size={16} />{w.errors.body[err.body]}</span>}
      {!question && phone}
    </form>
  );
}
