import { Suspense, type ReactNode } from "react";
import { copy } from "@/copy";
import { SiteHeader } from "@/features/cart/SiteHeader";

// Shared team page frame: header, title, team nav, then the guarded content (streams in).
export function TeamPage({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="container page-center" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-8)" }}>
        <h1>{title ?? copy.team.title}</h1>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>{children}</Suspense>
      </main>
    </>
  );
}
