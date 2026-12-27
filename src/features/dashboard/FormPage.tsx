import { Suspense, type ReactNode } from "react";
import { SiteHeader } from "@/features/cart/SiteHeader";
import styles from "./FormPage.module.css";

// The account's form pages (story, plan, new or edited work; a buyer's name): start-aligned, one column of at most
// 560px under the title, the first line --page-top under the header. The artist's pages are indigo.
export function FormPage({ children, side = "artist" }: { children: ReactNode; side?: "artist" | "buyer" }) {
  return (
    <div className={`${styles.frame} ${side === "artist" ? "side-artist" : ""}`}>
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
