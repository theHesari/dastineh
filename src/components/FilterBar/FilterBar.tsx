import Form from "next/form";
import Link from "next/link";
import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import type { Term } from "@/types/listing";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { LinkChips, inPlace } from "../LinkChips/LinkChips";
import styles from "./FilterBar.module.css";

type Props = { params: SearchParams; occasions: Term[]; categories: Term[]; onNavigate?: (href: string) => void };

const chips = (params: SearchParams, key: "occasion" | "category", terms: Term[]) =>
  terms.map((t) => ({ name: t.name, href: searchHref(params, { [key]: t.slug }), current: params[key] === t.slug }));

// Occasion and type chips toggle via links; price is a next/form GET form (works without JS). With onNavigate
// (the search page) both update the results in place instead of navigating (F-05.R15).
export function FilterBar({ params, occasions, categories, onNavigate }: Props) {
  const submitPrice = onNavigate && ((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onNavigate(searchHref(params, { min: String(f.get("min") ?? "").trim(), max: String(f.get("max") ?? "").trim() }, false));
  });
  const h = copy.home.hero;
  const s = copy.search;
  // F-05.R17: shown once any filter is on; clears occasion, type and price, keeps the search text.
  const filtered = Boolean(params.occasion || params.category || params.min || params.max);
  return (
    <div className={styles.bar}>
      <div className={styles.chipRow}>
        <LinkChips compact id="f-occasion" label={h.occasionsLabel} chips={chips(params, "occasion", occasions)} onNavigate={onNavigate} />
        <span className={styles.divider} aria-hidden="true" />
        <LinkChips compact id="f-category" label={h.spacesLabel} chips={chips(params, "category", categories)} onNavigate={onNavigate} />
      </div>
      <Form className={styles.price} action="/search" onSubmit={submitPrice}>
        {(["q", "occasion", "category"] as const).map((k) => params[k] && <input key={k} type="hidden" name={k} value={params[k]} />)}
        <span className={styles.label}>{s.price}</span>
        <label className="visually-hidden" htmlFor="f-min">{s.price} {s.priceMin}</label>
        <input id="f-min" name="min" inputMode="numeric" placeholder={s.priceMin} defaultValue={params.min} className={styles.input} />
        <label className="visually-hidden" htmlFor="f-max">{s.price} {s.priceMax}</label>
        <input id="f-max" name="max" inputMode="numeric" placeholder={s.priceMax} defaultValue={params.max} className={styles.input} />
        <Button type="submit" variant="ghost" icon="arrow">{s.apply}</Button>
        {filtered && <Link className={styles.clear} href={searchHref({ q: params.q }, {})} onClick={inPlace(onNavigate)}><Icon name="no" size={18} />{s.clear}</Link>}
      </Form>
    </div>
  );
}
