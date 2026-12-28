"use client";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { toast } from "@/features/feedback/toast";
import { useAfterSave } from "@/features/feedback/useAfterSave";
import type { About } from "@/types/about";
import { saveAbout, type AboutState } from "./actions";
import { ProfileFields } from "./ProfileFields";
import { ABOUT_LIMITS, type AboutField } from "./validate";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { fieldLine, fixedRows, formBox } from "./styles";

type Props = { initial: Partial<About>; first: boolean; profile?: { name: string; photoUrl: string | null } };

// F-11.R14: craft, city and the story in one column; one indigo primary. First time it leads on to the plan step and
// the first work; when editing (F-12.R23) it also carries the name and photo and goes back to «حساب من».
// The toast and the way on run once per save (useAfterSave).
export function AboutForm({ initial, first, profile }: Props) {
  const router = useRouter();
  const c = copy.about;
  const [state, action, pending] = useActionState<AboutState, FormData>(saveAbout, {});
  // Where to go comes from the action (decided before saving): the page itself re-renders as an edit once saved, and a
  // form kept from an earlier visit may still hold the props of that visit.
  useAfterSave(state, (s) => Boolean(s.saved), (s) => { toast(c.saved); router.push(s.next ?? "/dashboard"); });
  const v = state.values ?? { name: profile?.name ?? "", craft: initial.craft ?? "", city: initial.city ?? "", bio: initial.bio ?? "" };
  const err = (k: AboutField) => { const e = state.errors?.[k]; return e ? c.errors[k][e] : null; };
  return (
    <form action={action} className={formBox} noValidate>
      {profile && <ProfileFields name={v.name} photoUrl={profile.photoUrl} nameError={state.errors?.name} photoError={state.errors?.photo} />}
      <Field id="ab-craft" label={c.craft} error={err("craft")}>
        <Input id="ab-craft" className={fieldLine} name="craft" placeholder={c.craftPh} maxLength={ABOUT_LIMITS.craft} defaultValue={v.craft} />
      </Field>
      <Field id="ab-city" label={c.city} optional={copy.artist.form.optional} error={err("city")}>
        <Input id="ab-city" className={fieldLine} name="city" autoComplete="address-level2" maxLength={ABOUT_LIMITS.city} defaultValue={v.city} />
      </Field>
      <Field id="ab-bio" label={c.bio} hint={c.bioHint} error={err("bio")}>
        <Textarea id="ab-bio" name="bio" rows={7} className={fixedRows} maxLength={ABOUT_LIMITS.bio} defaultValue={v.bio} />
      </Field>
      <Button type="submit" variant="artist" disabled={pending}>{first ? c.continue : c.save}</Button>
    </form>
  );
}
