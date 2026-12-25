import { Suspense } from "react";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";
import { SearchResults } from "@/features/search/SearchResults";

export default function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className="container page-center" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-7)" }}>
        <h1>{copy.search.title}</h1>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "50vh" }} />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
