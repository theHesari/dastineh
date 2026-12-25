import Form from "next/form";
import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import type { Term } from "@/types/listing";
import { Button } from "../Button/Button";
import { LinkChips } from "../LinkChips/LinkChips";
import styles from "./FilterBar.module.css";

type Props = { params: SearchParams; occasions: Term[]; categories: Term[] };

const chips = (params: SearchParams, key: "occasion" | "category", terms: Term[]) =>
  terms.map((t) => ({ name: t.name, href: searchHref(params, { [key]: t.slug }), current: params[key] === t.slug }));

// Occasion and type chips toggle via links; price is a next/form GET form (client-side navigation, works without JS).
export function FilterBar({ params, occasions, categories }: Props) {
  const h = copy.home.hero;
  const s = copy.search;
  return (
    <div className={styles.bar}>
      <div className={styles.chipRow}>
        <LinkChips compact id="f-occasion" label={h.occasionsLabel} chips={chips(params, "occasion", occasions)} />
        <span className={styles.divider} aria-hidden="true" />
        <LinkChips compact id="f-category" label={h.spacesLabel} chips={chips(params, "category", categories)} />
      </div>
      <Form className={styles.price} action="/search">
        {(["q", "occasion", "category"] as const).map((k) => params[k] && <input key={k} type="hidden" name={k} value={params[k]} />)}
        <span className={styles.label}>{s.price}</span>
        <label className="visually-hidden" htmlFor="f-min">{s.price} {s.priceMin}</label>
        <input id="f-min" name="min" inputMode="numeric" placeholder={s.priceMin} defaultValue={params.min} className={styles.input} />
        <label className="visually-hidden" htmlFor="f-max">{s.price} {s.priceMax}</label>
        <input id="f-max" name="max" inputMode="numeric" placeholder={s.priceMax} defaultValue={params.max} className={styles.input} />
        <Button type="submit" variant="ghost" icon="arrow">{s.apply}</Button>
      </Form>
    </div>
  );
}
