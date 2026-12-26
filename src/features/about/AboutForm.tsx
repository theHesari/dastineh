"use client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { toast } from "@/features/feedback/toast";
import type { About } from "@/types/about";
import { saveAbout, type AboutState } from "./actions";
import { ABOUT_LIMITS, type AboutField } from "./validate";
import styles from "./AboutForm.module.css";

type Props = { initial: Partial<About>; next: "/dashboard/works/new" | "/dashboard"; first: boolean };

// F-11.R14: craft, city and the story; one indigo primary. First time it leads on to the first work.
export function AboutForm({ initial, next, first }: Props) {
  const [state, action, pending] = useActionState<AboutState, FormData>(saveAbout, {});
  const router = useRouter();
  const c = copy.about;
  const v = state.values ?? { craft: initial.craft ?? "", city: initial.city ?? "", bio: initial.bio ?? "" };
  const err = (k: AboutField) => { const e = state.errors?.[k]; return e ? c.errors[k][e] : null; };
  useEffect(() => {
    if (!state.saved) return;
    toast(c.saved);
    router.push(next);
  }, [state.saved, router, next, c.saved]);
  return (
    <form action={action} className={styles.form} noValidate>
      <p className={styles.sub}>{c.sub}</p>
      <div className={styles.pair}>
        <Field id="ab-craft" label={c.craft} error={err("craft")}>
          <input id="ab-craft" name="craft" placeholder={c.craftPh} maxLength={ABOUT_LIMITS.craft} defaultValue={v.craft} />
        </Field>
        <Field id="ab-city" label={c.city} optional={copy.artist.form.optional} error={err("city")}>
          <input id="ab-city" name="city" autoComplete="address-level2" maxLength={ABOUT_LIMITS.city} defaultValue={v.city} />
        </Field>
      </div>
      <Field id="ab-bio" label={c.bio} hint={c.bioHint} error={err("bio")}>
        <textarea id="ab-bio" name="bio" rows={7} maxLength={ABOUT_LIMITS.bio} defaultValue={v.bio} />
      </Field>
      <Button type="submit" variant="artist" disabled={pending}>{first ? c.continue : c.save}</Button>
    </form>
  );
}
