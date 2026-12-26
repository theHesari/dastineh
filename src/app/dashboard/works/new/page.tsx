import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ensureArtist, getOwnAbout } from "@/api/artists";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { WorkForm } from "@/features/works/WorkForm";

async function NewWork() {
  const user = await requireUser("/dashboard/works/new");
  await ensureArtist(user);
  // F-11.R14: a new artist tells their story before the first work.
  if (!(await getOwnAbout(user.id))?.bio) redirect("/dashboard/about");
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
      <main className="container page-center page-pad">
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <NewWork />
        </Suspense>
      </main>
    </>
  );
}
