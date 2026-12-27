import { Suspense } from "react";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";
import { SearchResults } from "@/features/search/SearchResults";
import styles from "@/features/search/SearchView.module.css";
import { homeCrumb } from "@/features/shop/crumbs";
import page from "@/features/shop/page.module.css";

// F-04/F-05 (kit «جست‌وجو»): breadcrumb → title → search on 6 columns → filters → count over a hairline → results.
export default function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className={`container ${page.main}`}>
        <Breadcrumb items={[homeCrumb, { label: copy.search.title }]} />
        <h1 className={styles.title}>{copy.search.title}</h1>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "50vh" }} />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
