import { listOrders, NEXT_STATUS } from "@/api/adminLists";
import { AdminPager } from "@/components/AdminPager/AdminPager";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { copy } from "@/copy";
import { OrdersTable } from "@/features/admin/OrdersTable";
import { pageOf } from "@/features/admin/page";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

type Search = Promise<Record<string, string | string[] | undefined>>;
const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Orders({ searchParams }: { searchParams: Search }) {
  await requireTeam();
  const page = await pageOf(searchParams);
  const { rows, pages } = await listOrders(page);
  if (!rows.length && page === 1) return <EmptyState text={copy.admin.orders.empty} />;
  return (
    <>
      <div className="adminTools">
        <Button variant="outline" href="/admin/export/orders" prefetch={false}>{copy.ops.exports.orders}</Button>
        <Button variant="outline" href="/admin/export/sales" prefetch={false}>{copy.ops.exports.sales}</Button>
      </div>
      <OrdersTable orders={rows.map(({ createdAt, ...o }) => ({ ...o, date: date.format(createdAt), at: +createdAt, next: NEXT_STATUS[o.status] ?? [] }))} />
      <AdminPager base="/admin/orders" page={page} pages={pages} />
    </>
  );
}

export default function OrdersPage({ searchParams }: { searchParams: Search }) {
  return <TeamPage title={copy.admin.nav.orders}><Orders searchParams={searchParams} /></TeamPage>;
}
