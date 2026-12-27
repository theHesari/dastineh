"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { PriceInput } from "@/components/PriceInput/PriceInput";
import { UploadDrop } from "@/components/UploadDrop/UploadDrop";
import { copy } from "@/copy";
import { toast } from "@/features/feedback/toast";
import { useAfterSave } from "@/features/feedback/useAfterSave";
import type { Term } from "@/types/listing";
import { publishWork, type PublishState } from "./actions";
import { saveWork } from "./editActions";
import { OptionalFields } from "./OptionalFields";
import { Input } from "@/components/ui/input";
import { fieldLine, formBox } from "@/features/about/styles";

type Props = { categories: Term[]; occasions: Term[]; work?: EditableWork };
export type EditableWork = { id: string; values: Record<string, string>; occasions: string[]; imageUrl: string | null; imageAlt: string };

// F-11: four required fields in one column, the rest folded away; «انتشار» is the only (indigo) primary. The photo
// standard (DESIGN-SYSTEM §4) sits under the upload. F-12.R24: given a work, the same form edits it — prefilled, the
// current photo shown and kept unless a new one is picked, «ذخیره‌ی تغییرات» as the primary; the toast and the way
// back to «حساب من» run once per save (useAfterSave).
export function WorkForm({ categories, occasions, work }: Props) {
  const router = useRouter();
  const f = copy.artist.form;
  const E = copy.artist.edit;
  const edit = (prev: PublishState, form: FormData) => saveWork(work!.id, prev, form);
  const [state, action, pending] = useActionState<PublishState, FormData>(work ? edit : publishWork, {});
  useAfterSave(state, (s) => Boolean(s.saved), () => { toast(E.saved); router.push("/dashboard"); });
  const e = state.errors ?? {};
  const v = state.values ?? work?.values ?? {};
  return (
    <form action={action} className={formBox}>
      {state.photo && <><input type="hidden" name="photoUrl" value={state.photo.url} /><input type="hidden" name="photoName" value={state.photo.name} /></>}
      {work?.imageUrl && !state.photo && <Image className="h-[150px] w-30 rounded-none bg-cream object-cover" src={work.imageUrl} alt={work.imageAlt} width={120} height={150} />}
      <UploadDrop
        key={state.photo?.url ?? "none"}
        id="w-photo" name="photo" label={f.photo} hint={work ? E.keepPhoto : f.photoHint} chosenName={state.photo?.name}
        maxBytes={8 * 1024 * 1024} tooBig={f.errors.photo.size}
        error={e.photo && f.errors.photo[e.photo as "required"]}
      />
      <div className="-mt-4 grid gap-1 text-caption text-stone">
        <p className="font-semibold text-ink">{f.photoStandardTitle}</p>
        <ul className="m-0 ps-4">{f.photoStandard.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
      <Field id="w-title" label={f.itemTitle} error={e.title && f.errors.title.required}>
        <Input id="w-title" className={fieldLine} name="title" placeholder={f.itemTitlePh} maxLength={120} defaultValue={v.title} />
      </Field>
      <PriceInput key={v.price ?? ""} id="w-price" name="price" serverError={e.price && f.priceError} defaultValue={v.price} />
      <Field id="w-category" label={f.category} error={e.category && f.errors.category.required}>
        <select key={v.category ?? ""} id="w-category" name="category" defaultValue={v.category ?? ""}>
          <option value="" disabled>{f.categoryPh}</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </Field>
      <OptionalFields occasions={occasions} values={v} checked={state.occasions ?? work?.occasions ?? []} stockError={e.stock && f.errors.stock.invalid} />
      <Button type="submit" variant="artist" disabled={pending}>{work ? E.save : copy.common.buttons.publish}</Button>
    </form>
  );
}
