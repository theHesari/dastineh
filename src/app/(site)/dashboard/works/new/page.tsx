import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getArtistForUser } from "@/api/artists";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { WorkForm } from "@/features/works/WorkForm";

async function NewWork() {
  const user = await requireUser("/dashboard/works/new");
  // F-11.R14: a new artist tells their story before the first work (saving it creates the artist profile).
  const artist = await getArtistForUser(user.id);
  if (!artist?.bio) redirect("/dashboard/about");
  const first = artist.works.length === 0;
  const [categories, occasions] = await Promise.all([listCategories(), listOccasions({ includeInactive: true })]);
  return (
    <>
      <h1>{first ? copy.artist.form.title : copy.artist.form.titleMore}</h1>
      <WorkForm categories={categories} occasions={occasions} first={first} />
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
