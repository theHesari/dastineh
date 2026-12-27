"use client";
import Form from "next/form";
import type { FormEvent } from "react";
import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import styles from "./SearchBar.module.css";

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
      <span className={styles.icon} aria-hidden="true"><Icon name="search" /></span>
      <input className={styles.input} id={id} name="q" type="search" placeholder={h.searchPlaceholder} defaultValue={defaultValue} />
      <Button type="submit" variant={primary ? "primary" : "secondary"} className={styles.submit}>{h.search}</Button>
    </>
  );
  return action ? (
    <Form className={styles.search} role="search" action={action} onSubmit={submit}>{fields}</Form>
  ) : (
    <form className={styles.search} role="search" onSubmit={submit}>{fields}</form>
  );
}
