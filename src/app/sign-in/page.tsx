import { redirect } from "next/navigation";
import { Suspense } from "react";
import { copy } from "@/copy";
import { getCurrentUser, safeNext } from "@/features/auth/session";
import { SignInFlow } from "@/features/auth/SignInFlow";
import { SiteHeader } from "@/features/cart/SiteHeader";

type Search = Promise<Record<string, string | string[] | undefined>>;

async function Flow({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const asked = [params.next].flat()[0];
  const next = safeNext(asked);
  // Already signed in: go where they asked, or to their account (never silently back to the homepage).
  if (await getCurrentUser()) redirect(asked ? next : "/dashboard");
  return <SignInFlow next={next} side={[params.side].flat()[0] === "artist" ? "artist" : "buyer"} />;
}

export default function SignInPage({ searchParams }: { searchParams: Search }) {
  return (
    <>
      <SiteHeader />
      <main className="container page-center" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-8)" }}>
        <h1>{copy.auth.title}</h1>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <Flow searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
