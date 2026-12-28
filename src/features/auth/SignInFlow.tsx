"use client";
import { useActionState } from "react";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { signIn, type SignInState } from "./actions";

// One narrow column from the start edge; one primary per step (DESIGN-SYSTEM §3, §6). Fields fill the column, the
// primary keeps its own width (the full width on phones).
const form = "grid w-full max-w-[480px] justify-items-start gap-6 text-start *:w-full [&>button]:w-auto max-sm:[&>button]:w-full";
const sent = "text-small leading-[1.7] text-stone";
const link = "min-h-11 cursor-pointer border-0 bg-transparent p-0 text-ink underline underline-offset-4 [font:400_var(--text-small)/1.5_var(--font-ui)]";

// F-10: phone, then code (plus name for a new number). One primary per step; artist path is indigo.
export function SignInFlow({ next, side }: { next: string; side: "artist" | "buyer" }) {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, { step: "phone" });
  const a = copy.auth;
  const variant = side === "artist" ? "artist" : "primary";
  const error = state.error && a.errors[state.error];
  return (
    <form action={action} className={form}>
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="side" value={side} />
      {state.step === "phone" ? (
        <>
          <Field id="phone" label={a.phone} error={error}>
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={a.phonePlaceholder} defaultValue={state.phone} required />
          </Field>
          <Button type="submit" name="intent" value="send" variant={variant} disabled={pending}>{a.sendCode}</Button>
        </>
      ) : (
        <>
          <input type="hidden" name="phone" value={state.phone} />
          {state.needName ? (
            <>
              {/* Code already checked: keep it for the final submit, ask only for the name. */}
              <input type="hidden" name="code" value={state.code} />
              <p className={sent} role="status">{a.welcome}</p>
              <Field id="name" label={a.name} error={state.error === "name" ? error : undefined}>
                <input id="name" name="name" autoComplete="name" maxLength={60} defaultValue={state.name} required autoFocus />
              </Field>
              <Button type="submit" name="intent" value="confirm" variant={variant} disabled={pending}>{a.createAccount}</Button>
            </>
          ) : (
            <>
              <p className={sent}>{a.codePrompt} <bdi dir="ltr">{toPersianDigits(state.phone ?? "")}</bdi></p>
              {state.devCode && <Alert tone="warning" title={a.devCode(state.devCode)} />}
              <Field id="code" label={a.code} error={error}>
                <input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={5} required defaultValue={state.code} />
              </Field>
              <Button type="submit" name="intent" value="confirm" variant={variant} disabled={pending}>{a.confirm}</Button>
            </>
          )}
          <div className="flex flex-wrap justify-start gap-6">
            <button type="submit" name="intent" value="resend" formNoValidate className={link}>{a.resend}</button>
            <button type="submit" name="intent" value="change" formNoValidate className={link}>{a.changePhone}</button>
          </div>
        </>
      )}
    </form>
  );
}
