import { Suspense } from "react";
import { ensureArtist } from "@/api/artists";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { WorkForm } from "@/features/works/WorkForm";

async function NewWork() {
  const user = await requireUser("/dashboard/works/new");
  await ensureArtist(user);
  const [categories, occasions] = await Promise.all([listCategories(), listOccasions({ includeInactive: true })]);
  return (
    <>
      <h1>{copy.artist.form.title}</h1>
      <WorkForm categories={categories} occasions={occasions} />
    </>
  );
}

export default function NewWorkPage() {
  return (
    <>
      <SiteHeader />
      <main className="container page-center" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-8)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <NewWork />
        </Suspense>
      </main>
    </>
  );
}
