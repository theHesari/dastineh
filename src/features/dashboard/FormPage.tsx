import { Suspense, type ReactNode } from "react";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { cn } from "@/lib/utils";

// One start-aligned column of at most 560px, 32px between its parts.
export const formColumn = "items-start gap-8! *:w-full *:max-w-140"; // ! over .page-pad's gap

// The account's form pages (story, plan, new or edited work; a buyer's name): start-aligned, one column of at most
// 560px under the title, the first line --page-top under the header. The artist's pages are indigo.
export function FormPage({ children, side = "artist" }: { children: ReactNode; side?: "artist" | "buyer" }) {
  return (
    <div className={cn("contents", side === "artist" && "side-artist")}>
      <SiteHeader />
      <main className={cn("container page-pad", formColumn)}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>{children}</Suspense>
      </main>
    </div>
  );
}

// Title and its one line, above the form.
export function FormHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="grid gap-2">
      <h1>{title}</h1>
      <p className="text-stone">{sub}</p>
    </div>
  );
}
