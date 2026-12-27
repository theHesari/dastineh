import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import type { Term } from "@/types/listing";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { fieldLine, fixedRows } from "@/features/about/styles";

// F-11.R5: everything here is optional and can be filled later.
type Props = { occasions: Term[]; values?: Record<string, string>; checked?: string[]; stockError?: string | null };

export function OptionalFields({ occasions, values: v = {}, checked = [], stockError }: Props) {
  const f = copy.artist.form;
  return (
    <details className="border-t border-sand pt-4" open={Boolean(v.description || v.materials || v.dimensions || v.stock || v.alt || checked.length || stockError) || undefined}>
      <summary className="flex min-h-12 cursor-pointer items-center text-small font-semibold underline-offset-4 hover:underline">{f.more}</summary>
      <div className="grid gap-6 pt-4">
        <Field id="w-description" label={f.description} optional={f.optional}>
          <Textarea id="w-description" name="description" rows={4} className={fixedRows} maxLength={2000} defaultValue={v.description} />
        </Field>
        <Field id="w-materials" label={f.materials} optional={f.optional}><Input id="w-materials" className={fieldLine} name="materials" maxLength={200} defaultValue={v.materials} /></Field>
        <Field id="w-dimensions" label={f.dimensions} optional={f.optional}><Input id="w-dimensions" className={fieldLine} name="dimensions" maxLength={200} defaultValue={v.dimensions} /></Field>
        <Field id="w-stock" label={f.stock} optional={f.optional} error={stockError}><Input id="w-stock" className={fieldLine} name="stock" inputMode="numeric" defaultValue={v.stock} /></Field>
        <fieldset className="m-0 flex flex-wrap gap-x-4 gap-y-1 border-0 p-0">
          <legend className="mb-1 w-full text-small font-semibold">{f.occasions} <span className="text-caption font-normal text-stone">{f.optional}</span></legend>
          {occasions.map((o) => (
            <label key={o.slug} className="inline-flex min-h-12 items-center gap-2 text-small"><input className="size-5 accent-ink" type="checkbox" name="occasion" value={o.slug} defaultChecked={checked.includes(o.slug)} /> {o.name}</label>
          ))}
        </fieldset>
        <Field id="w-alt" label={f.alt} hint={f.altHint} optional={f.optional}><Input id="w-alt" className={fieldLine} name="alt" maxLength={200} defaultValue={v.alt} /></Field>
      </div>
    </details>
  );
}
