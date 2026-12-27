import { listWorks } from "@/api/adminLists";
import { copy } from "@/copy";
import { WorksTable } from "@/features/admin/CatalogTables";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

async function Works() {
  await requireTeam();
  return <WorksTable works={await listWorks()} />;
}

export default function WorksPage() {
  return <TeamPage title={copy.admin.nav.works}><Works /></TeamPage>;
}
