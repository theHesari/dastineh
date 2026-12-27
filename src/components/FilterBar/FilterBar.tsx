"use client";
import Form from "next/form";
import { useEffect, useRef } from "react";
import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import type { Term } from "@/types/listing";
import { Button } from "../Button/Button";
import { LinkChips } from "../LinkChips/LinkChips";
import styles from "./FilterBar.module.css";

type Props = { params: SearchParams; occasions: Term[]; categories: Term[]; onNavigate?: (href: string) => void };

const chips = (params: SearchParams, key: "occasion" | "category", terms: Term[]) =>
  terms.map((t) => ({ name: t.name, href: searchHref(params, { [key]: t.slug }), current: params[key] === t.slug }));

// Occasion and type chips toggle via links; price is a next/form GET form (works without JS). With onNavigate
// (the search page) both update the results in place instead of navigating (F-05.R15).
export function FilterBar({ params, occasions, categories, onNavigate }: Props) {
  // The price fields follow the address bar, also after Back/Forward (F-05.R15).
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const f = form.current;
    if (!f) return;
    (f.elements.namedItem("min") as HTMLInputElement).value = params.min ?? "";
    (f.elements.namedItem("max") as HTMLInputElement).value = params.max ?? "";
  }, [params.min, params.max]);
  // Back/Forward also read the address bar directly: useSearchParams can miss a pushState made while the router is busy,
  // and then never sees the change to undo.
  useEffect(() => {
    const sync = () => {
      const f = form.current;
      const q = new URLSearchParams(window.location.search);
      if (f) for (const k of ["min", "max"]) (f.elements.namedItem(k) as HTMLInputElement).value = q.get(k) ?? "";
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const submitPrice = onNavigate && ((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onNavigate(searchHref(params, { min: String(f.get("min") ?? "").trim(), max: String(f.get("max") ?? "").trim() }, false));
  });
  const h = copy.home.hero;
  const s = copy.search;
  return (
    <div className={styles.bar}>
      <div className={styles.chipRow}>
        <LinkChips compact id="f-occasion" label={h.occasionsLabel} chips={chips(params, "occasion", occasions)} onNavigate={onNavigate} />
        <span className={styles.divider} aria-hidden="true" />
        <LinkChips compact id="f-category" label={h.spacesLabel} chips={chips(params, "category", categories)} onNavigate={onNavigate} />
      </div>
      <Form ref={form} className={styles.price} action="/search" onSubmit={submitPrice}>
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
