import { listOrders, NEXT_STATUS } from "@/api/adminLists";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { copy } from "@/copy";
import { OrdersTable } from "@/features/admin/OrdersTable";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Orders() {
  await requireTeam();
  const orders = await listOrders();
  if (!orders.length) return <EmptyState text={copy.admin.orders.empty} />;
  return <OrdersTable orders={orders.map(({ createdAt, ...o }) => ({ ...o, date: date.format(createdAt), at: +createdAt, next: NEXT_STATUS[o.status] ?? [] }))} />;
}

export default function OrdersPage() {
  return <TeamPage title={copy.admin.nav.orders}><Orders /></TeamPage>;
}
