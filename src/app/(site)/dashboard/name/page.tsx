import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { FormHead, FormPage } from "@/features/dashboard/FormPage";
import { NameForm } from "@/features/profile/NameForm";

// F-12.R23: a buyer's «ویرایش نام» (an artist edits their name with their story, /dashboard/about).
async function Name() {
  const user = await requireUser("/dashboard/name");
  const d = copy.dashboard;
  return (
    <>
      <FormHead title={d.nameTitle} sub={d.nameSub} />
      <NameForm name={user.name} />
    </>
  );
}

export default function NamePage() {
  return <FormPage side="buyer"><Name /></FormPage>;
}
