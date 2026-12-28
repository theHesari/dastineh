"use client";
import Form from "next/form";
import type { FormEvent } from "react";
import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";

// DESIGN-SYSTEM §6 (owner's pick): one pill, 56px — search icon, the query, and the button resting inside it. The whole
// pill takes the field focus (2px ink line); the input draws none of its own (! beats the site-wide controls.css).
const pill = [
  "flex min-h-14 w-full max-w-160 items-center gap-2 rounded-full border border-dust bg-paper p-1 ps-6",
  "transition-[border-color,box-shadow] duration-200 hover:border-ink focus-within:border-ink focus-within:shadow-[inset_0_0_0_1px_var(--ink)]",
].join(" ");
const input = [
  "min-h-11 w-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-body leading-[1.6] font-normal text-ink placeholder:text-stone",
  "focus-visible:shadow-none! focus-visible:outline-none! [&::-webkit-search-cancel-button]:hidden",
].join(" ");
// The button keeps the pill and the side's button colour, at its label's width on every screen.
const button = "min-h-[46px] w-auto max-sm:w-auto min-w-0 sm:min-w-0 flex-none rounded-full px-6 max-[479px]:px-4";

type Props = { id: string; primary?: boolean; onSearch?: (query: string) => void; action?: string; defaultValue?: string; clearable?: boolean; keep?: Record<string, string | undefined> };

// With an action URL it is a next/form GET form: client-side navigation, no full page load.
// primary: the button is the screen's one primary action (landings); elsewhere it is the secondary outline.
export function SearchBar({ id, primary = true, onSearch, action, defaultValue, clearable, keep }: Props) {
  const h = copy.home.hero;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    if (!q || onSearch) e.preventDefault();
    // clearable (the /search page): submitting an empty box drops the search text (F-05.R15).
    if (q || (clearable && onSearch)) onSearch?.(q);
  };
  const fields = (
    <>
      {/* Without JavaScript the form submits to `action`; the active filters ride along (F-05.R15). */}
      {keep && Object.entries(keep).map(([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />)}
      <label className="visually-hidden" htmlFor={id}>{h.search}</label>
      <span className="grid flex-none text-stone" aria-hidden="true"><Icon name="search" /></span>
      <input className={input} id={id} name="q" type="search" placeholder={h.searchPlaceholder} defaultValue={defaultValue} />
      <Button type="submit" variant={primary ? "primary" : "secondary"} className={button}>{h.search}</Button>
    </>
  );
  return action ? (
    <Form className={pill} role="search" action={action} onSubmit={submit}>{fields}</Form>
  ) : (
    <form className={pill} role="search" onSubmit={submit}>{fields}</form>
  );
}
