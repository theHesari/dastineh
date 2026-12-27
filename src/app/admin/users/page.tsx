import { listUsers } from "@/api/adminLists";
import { copy } from "@/copy";
import { UsersTable } from "@/features/admin/UsersTable";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Users() {
  await requireTeam();
  return <UsersTable users={(await listUsers()).map(({ joined, ...u }) => ({ ...u, joined: date.format(joined), at: +joined }))} />;
}

export default function UsersPage() {
  return <TeamPage title={copy.admin.nav.users}><Users /></TeamPage>;
}
