import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import type { Term } from "@/types/listing";
import styles from "./WorkForm.module.css";

// F-11.R5: everything here is optional and can be filled later.
export function OptionalFields({ occasions }: { occasions: Term[] }) {
  const f = copy.artist.form;
  return (
    <details className={styles.more}>
      <summary>{f.more}</summary>
      <div className={styles.moreBody}>
        <Field id="w-description" label={f.description} optional={f.optional}>
          <textarea id="w-description" name="description" rows={4} maxLength={2000} />
        </Field>
        <Field id="w-materials" label={f.materials} optional={f.optional}><input id="w-materials" name="materials" maxLength={200} /></Field>
        <Field id="w-dimensions" label={f.dimensions} optional={f.optional}><input id="w-dimensions" name="dimensions" maxLength={200} /></Field>
        <Field id="w-stock" label={f.stock} optional={f.optional}><input id="w-stock" name="stock" inputMode="numeric" /></Field>
        <fieldset className={styles.occasions}>
          <legend>{f.occasions} <span className={styles.optional}>{f.optional}</span></legend>
          {occasions.map((o) => (
            <label key={o.slug} className={styles.check}><input type="checkbox" name="occasion" value={o.slug} /> {o.name}</label>
          ))}
        </fieldset>
        <Field id="w-alt" label={f.alt} hint={f.altHint} optional={f.optional}><input id="w-alt" name="alt" maxLength={200} /></Field>
      </div>
    </details>
  );
}
