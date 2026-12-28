import { getOwnAbout } from "@/api/artists";
import { copy } from "@/copy";
import { AboutForm } from "@/features/about/AboutForm";
import { requireUser } from "@/features/auth/session";
import { FormHead, FormPage } from "@/features/dashboard/FormPage";

// F-11.R14: shown once before the first work; F-12.R23: from the dashboard to edit name, photo, craft, city and story.
async function About() {
  const user = await requireUser("/dashboard/about");
  // The artist profile is created when the story is first saved (saveAbout), not by opening this page (F-11.R19); the
  // action decides where saving leads (the first work, or «حساب من»).
  const mine = await getOwnAbout(user.id);
  const first = !mine?.bio;
  const c = copy.about;
  return (
    <>
      <FormHead title={first ? c.title : c.editTitle} sub={first ? c.sub : c.editSub} />
      <AboutForm
        initial={{ craft: mine?.craft ?? "", city: mine?.city, bio: mine?.bio ?? "" }} first={first}
        profile={first || !mine ? undefined : { name: mine.name, photoUrl: mine.photoUrl }}
      />
    </>
  );
}

export default function AboutPage() {
  return <FormPage><About /></FormPage>;
}
