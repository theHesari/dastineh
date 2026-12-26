import { Suspense } from "react";
import { ensureArtist, getArtistForUser, getOwnAbout } from "@/api/artists";
import { copy } from "@/copy";
import { AboutForm } from "@/features/about/AboutForm";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";

// F-11.R14: shown once before the first work, and from the dashboard to edit later.
async function About() {
  const user = await requireUser("/dashboard/about");
  await ensureArtist(user);
  const [mine, artist] = await Promise.all([getOwnAbout(user.id), getArtistForUser(user.id)]);
  const first = !mine?.bio;
  const next = artist?.works.length ? "/dashboard" : "/dashboard/works/new";
  return (
    <>
      <h1>{copy.about.title}</h1>
      <AboutForm initial={{ craft: mine?.craft ?? "", city: mine?.city, bio: mine?.bio ?? "" }} next={next} first={first} />
    </>
  );
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="container page-center page-pad">
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}>
          <About />
        </Suspense>
      </main>
    </>
  );
}
