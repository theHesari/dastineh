import { getArtistForUser, getOwnAbout } from "@/api/artists";
import { copy } from "@/copy";
import { AboutForm } from "@/features/about/AboutForm";
import { requireUser } from "@/features/auth/session";
import { FormHead, FormPage } from "@/features/dashboard/FormPage";

// F-11.R14: shown once before the first work, and from the dashboard to edit later.
async function About() {
  const user = await requireUser("/dashboard/about");
  // The artist profile is created when the story is first saved (saveAbout), not by opening this page (F-11.R19).
  const [mine, artist] = await Promise.all([getOwnAbout(user.id), getArtistForUser(user.id)]);
  const first = !mine?.bio;
  const next = artist?.works.length ? "/dashboard" : "/dashboard/works/new";
  return (
    <>
      <FormHead title={copy.about.title} sub={copy.about.sub} />
      <AboutForm initial={{ craft: mine?.craft ?? "", city: mine?.city, bio: mine?.bio ?? "" }} next={next} first={first} />
    </>
  );
}

export default function AboutPage() {
  return <FormPage><About /></FormPage>;
}
