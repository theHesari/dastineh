import { listWorks } from "@/api/adminLists";
import { AdminPager } from "@/components/AdminPager/AdminPager";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { WorksTable } from "@/features/admin/CatalogTables";
import { pageOf } from "@/features/admin/page";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

type Search = Promise<Record<string, string | string[] | undefined>>;

async function Works({ searchParams }: { searchParams: Search }) {
  await requireTeam();
  const page = await pageOf(searchParams);
  const { rows, pages } = await listWorks(page);
  return (
    <>
      <div className="adminTools"><Button variant="outline" href="/admin/export/works" prefetch={false}>{copy.ops.exports.works}</Button></div>
      <WorksTable works={rows} />
      <AdminPager base="/admin/works" page={page} pages={pages} />
    </>
  );
}

export default function WorksPage({ searchParams }: { searchParams: Search }) {
  return <TeamPage title={copy.admin.nav.works}><Works searchParams={searchParams} /></TeamPage>;
}
