"use client";
import { useActionState, useEffect } from "react";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { provinces } from "@/copy/provinces";
import type { Address } from "@/types/address";
import { saveAddress, type SaveState } from "./actions";
import type { AddressField } from "./validate";

type Props = { onSaved: (id: string, addresses: Address[]) => void; onCancel?: () => void };

// New delivery address: six short fields, errors under each (F-09.R2).
export function AddressForm({ onSaved, onCancel }: Props) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveAddress, {});
  const c = copy.checkout;
  const v = state.values ?? {};
  const err = (k: AddressField) => { const e = state.errors?.[k]; return e ? c.errors[k][e] : null; };
  useEffect(() => { if (state.saved) onSaved(state.saved.id, state.saved.addresses); }, [state.saved, onSaved]);
  return (
    <form action={action} className="grid gap-6 border-t border-sand pt-6" noValidate>
      {state.limit && <Alert tone="warning" title={c.limit} />}
      <Field id="a-recipient" label={c.fields.recipient} error={err("recipient")}>
        <input id="a-recipient" name="recipient" autoComplete="name" maxLength={80} defaultValue={v.recipient} />
      </Field>
      <Field id="a-phone" label={c.fields.phone} error={err("phone")}>
        <input id="a-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue={v.phone} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="a-province" label={c.fields.province} error={err("province")}>
          <select key={v.province ?? ""} id="a-province" name="province" defaultValue={v.province ?? ""}>
            <option value="" disabled>{c.fields.provincePh}</option>
            {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
        <Field id="a-city" label={c.fields.city} error={err("city")}>
          <input id="a-city" name="city" autoComplete="address-level2" maxLength={60} defaultValue={v.city} />
        </Field>
      </div>
      <Field id="a-street" label={c.fields.street} error={err("street")}>
        <textarea id="a-street" name="street" rows={2} autoComplete="street-address" placeholder={c.fields.streetPh} maxLength={300} defaultValue={v.street} />
      </Field>
      <Field id="a-postal" label={c.fields.postalCode} hint={c.fields.postalHint} error={err("postalCode")}>
        <input id="a-postal" name="postalCode" inputMode="numeric" autoComplete="postal-code" dir="ltr" defaultValue={v.postalCode} />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="outline" disabled={pending}>{c.save}</Button>
        {onCancel && <Button variant="text" onClick={onCancel}>{c.cancelNew}</Button>}
      </div>
    </form>
  );
}
