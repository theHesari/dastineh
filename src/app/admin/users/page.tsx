import { listUsers } from "@/api/adminLists";
import { AdminPager } from "@/components/AdminPager/AdminPager";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { pageOf } from "@/features/admin/page";
import { UsersTable } from "@/features/admin/UsersTable";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

type Search = Promise<Record<string, string | string[] | undefined>>;
const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Users({ searchParams }: { searchParams: Search }) {
  await requireTeam();
  const page = await pageOf(searchParams);
  const { rows, pages } = await listUsers(page);
  return (
    <>
      <div className="adminTools"><Button variant="outline" href="/admin/export/users" prefetch={false}>{copy.ops.exports.users}</Button></div>
      <UsersTable users={rows.map(({ joined, ...u }) => ({ ...u, joined: date.format(joined), at: +joined }))} />
      <AdminPager base="/admin/users" page={page} pages={pages} />
    </>
  );
}

export default function UsersPage({ searchParams }: { searchParams: Search }) {
  return <TeamPage title={copy.admin.nav.users}><Users searchParams={searchParams} /></TeamPage>;
}
