import { Suspense } from "react";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { Dashboard } from "@/features/dashboard/Dashboard";

export default function DashboardPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <>
      <SiteHeader />
      <main className="container page-center" style={{ paddingBlock: "var(--s-8)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <Dashboard searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
