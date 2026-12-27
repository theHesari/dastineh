import { Suspense, type ReactNode } from "react";
import { SiteHeader } from "@/features/cart/SiteHeader";
import styles from "./FormPage.module.css";

// The artist's form pages (story, new work): an indigo screen, start-aligned, one column of at most 560px under the
// title, the first line --page-top under the header.
export function FormPage({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.frame} side-artist`}>
      <SiteHeader />
      <main className={`container page-pad ${styles.page}`}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>{children}</Suspense>
      </main>
    </div>
  );
}

// Title and its one line, above the form.
export function FormHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div className={styles.head}>
      <h1>{title}</h1>
      <p className={styles.sub}>{sub}</p>
    </div>
  );
}
