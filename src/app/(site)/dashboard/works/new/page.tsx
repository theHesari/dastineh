import { redirect } from "next/navigation";
import { getArtistForUser } from "@/api/artists";
import { getOwnPlan } from "@/api/plans";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { FormHead, FormPage } from "@/features/dashboard/FormPage";
import { PlanStep } from "@/features/plan/PlanStep";
import { WorkForm } from "@/features/works/WorkForm";

async function NewWork() {
  const user = await requireUser("/dashboard/works/new");
  // F-11.R14: a new artist tells their story before the first work (saving it creates the artist profile).
  const artist = await getArtistForUser(user.id);
  if (!artist?.bio) redirect("/dashboard/about");
  // F-17.R14: then their plan, chosen here before the form appears.
  if (!(await getOwnPlan(user.id))) return <PlanStep />;
  const first = artist.works.length === 0;
  const [categories, occasions] = await Promise.all([listCategories(), listOccasions({ includeInactive: true })]);
  const f = copy.artist.form;
  return (
    <>
      <FormHead title={first ? f.title : f.titleMore} sub={first ? f.sub : f.subMore} />
      <WorkForm categories={categories} occasions={occasions} />
    </>
  );
}

export default function NewWorkPage() {
  return <FormPage><NewWork /></FormPage>;
}
