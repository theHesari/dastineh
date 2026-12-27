import { Suspense, type ReactNode } from "react";

// F-21.R2: one admin screen inside the admin shell (app/admin/layout): its title, then the guarded content (streams in).
export function TeamPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h1>{title}</h1>
      <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>{children}</Suspense>
    </>
  );
}
