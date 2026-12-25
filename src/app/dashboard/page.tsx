import { Suspense } from "react";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";

// Placeholder until Task 5: proves the sign-in guard.
async function Dashboard() {
  const user = await requireUser("/dashboard");
  return <h1>{user.name}</h1>;
}

export default function DashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="container" style={{ paddingBlock: "var(--s-8)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <Dashboard />
        </Suspense>
      </main>
    </>
  );
}
