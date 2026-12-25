"use client";
import { copy } from "@/copy";
import { Button } from "../Button/Button";
import styles from "./SearchBar.module.css";

type Props = { id: string; onSearch?: (query: string) => void; action?: string };

export function SearchBar({ id, onSearch, action }: Props) {
  const h = copy.home.hero;
  return (
    <form
      className={styles.search}
      role="search"
      action={action}
      onSubmit={(e) => {
        const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        if (!q || onSearch) e.preventDefault();
        if (q) onSearch?.(q);
      }}
    >
      <label className="visually-hidden" htmlFor={id}>{h.search}</label>
      <input className={styles.input} id={id} name="q" type="search" placeholder={h.searchPlaceholder} />
      <Button type="submit" icon="search">{h.search}</Button>
    </form>
  );
}
