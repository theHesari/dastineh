import { Suspense } from "react";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { Dashboard } from "@/features/dashboard/Dashboard";

// The header is part of <Dashboard>: an artist's account takes the indigo accent from the logo down.
export default function DashboardPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<><SiteHeader /><main aria-busy="true" style={{ minHeight: 240 }} /></>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}
