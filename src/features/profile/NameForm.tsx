"use client";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { toast } from "@/features/feedback/toast";
import { useAfterSave } from "@/features/feedback/useAfterSave";
import { Input } from "@/components/ui/input";
import { fieldLine, formBox } from "@/features/about/styles";
import { saveMyName, type NameState } from "./actions";
import { NAME_MAX } from "./validate";

// F-12.R23 (buyer's «ویرایش نام»): one field, one primary; the toast and the way back run once per save.
export function NameForm({ name }: { name: string }) {
  const router = useRouter();
  const d = copy.dashboard;
  const [state, action, pending] = useActionState<NameState, FormData>(saveMyName, {});
  useAfterSave(state, (s) => Boolean(s.saved), () => { toast(d.nameSaved); router.push("/dashboard"); });
  return (
    <form action={action} className={formBox} noValidate>
      <Field id="nm-name" label={copy.about.name} error={state.error ? copy.about.nameErrors[state.error] : null}>
        <Input id="nm-name" className={fieldLine} name="name" autoComplete="name" maxLength={NAME_MAX} defaultValue={state.value ?? name} />
      </Field>
      <Button type="submit" variant="primary" disabled={pending}>{d.saveName}</Button>
    </form>
  );
}
