"use client";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { PriceInput } from "@/components/PriceInput/PriceInput";
import { UploadDrop } from "@/components/UploadDrop/UploadDrop";
import { copy } from "@/copy";
import type { Term } from "@/types/listing";
import { publishWork, type PublishState } from "./actions";
import { OptionalFields } from "./OptionalFields";
import styles from "./WorkForm.module.css";

// F-11: four required fields, the rest folded away; «انتشار» is the only (indigo) primary.
export function WorkForm({ categories, occasions, first = true }: { categories: Term[]; occasions: Term[]; first?: boolean }) {
  const [state, action, pending] = useActionState<PublishState, FormData>(publishWork, {});
  const f = copy.artist.form;
  const e = state.errors ?? {};
  const v = state.values ?? {};
  return (
    <form action={action} className={styles.form}>
      <p className={styles.sub}>{first ? f.sub : f.subMore}</p>
      {state.photo && <><input type="hidden" name="photoUrl" value={state.photo.url} /><input type="hidden" name="photoName" value={state.photo.name} /></>}
      <UploadDrop
        key={state.photo?.url ?? "none"}
        id="w-photo" name="photo" label={f.photo} hint={f.photoHint} chosenName={state.photo?.name}
        maxBytes={8 * 1024 * 1024} tooBig={f.errors.photo.size}
        error={e.photo && f.errors.photo[e.photo as "required"]}
      />
      <Field id="w-title" label={f.itemTitle} error={e.title && f.errors.title.required}>
        <input id="w-title" name="title" placeholder={f.itemTitlePh} maxLength={120} defaultValue={v.title} />
      </Field>
      <PriceInput key={v.price ?? ""} id="w-price" name="price" serverError={e.price && f.priceError} defaultValue={v.price} />
      <Field id="w-category" label={f.category} error={e.category && f.errors.category.required}>
        <select key={v.category ?? ""} id="w-category" name="category" defaultValue={v.category ?? ""}>
          <option value="" disabled>{f.categoryPh}</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </Field>
      <OptionalFields occasions={occasions} values={v} checked={state.occasions ?? []} stockError={e.stock && f.errors.stock.invalid} />
      <Button type="submit" variant="artist" disabled={pending}>{copy.common.buttons.publish}</Button>
    </form>
  );
}
