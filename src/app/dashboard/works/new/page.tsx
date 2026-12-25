import { Suspense } from "react";
import { ensureArtist } from "@/api/artists";
import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";

async function NewWork() {
  const user = await requireUser("/dashboard/works/new");
  await ensureArtist(user);
  return <h1>{copy.artist.form.title}</h1>;
}

export default function NewWorkPage() {
  return (
    <>
      <SiteHeader />
      <main className="container" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-8)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <NewWork />
        </Suspense>
      </main>
    </>
  );
}
