import { listAllOccasions, listCurationWorks } from "@/api/curation";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { CurationTables } from "@/features/team/CurationTables";
import { TeamNav } from "@/features/team/TeamNav";
import { TeamPage } from "@/features/team/TeamPage";

async function Curation() {
  await requireTeam();
  const [occasions, works] = await Promise.all([listAllOccasions(), listCurationWorks()]);
  return (
    <>
      <TeamNav />
      <CurationTables occasions={occasions.map(({ slug, name, active }) => ({ slug, name, active }))} works={works} />
    </>
  );
}

export default function OccasionsPage() {
  return <TeamPage title={copy.team.nav.occasions}><Curation /></TeamPage>;
}
