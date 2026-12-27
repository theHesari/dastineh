import type { ReactNode } from "react";
import { AdminShell } from "@/components/AdminShell/AdminShell";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { signOut } from "@/features/auth/actions";

const n = copy.admin.nav;
const items = [
  ["/admin", n.overview], ["/admin/orders", n.orders], ["/admin/artists", n.artists], ["/admin/works", n.works], ["/admin/users", n.users],
  ["/admin/verifications", n.verifications], ["/admin/reports", n.reports], ["/admin/messages", n.messages], ["/admin/occasions", n.occasions], ["/admin/team", n.team], ["/admin/log", n.log],
].map(([href, label]) => ({ href, label }));

// F-21: the admin app's frame, served on its own port (ADMIN_SITE=on); src/proxy.ts keeps /admin off the public site.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminShell brand={copy.admin.brand} navLabel={copy.admin.navLabel} items={items}
      signOut={<form action={signOut}><Button type="submit" variant="text">{copy.admin.signOut}</Button></form>}>
      {children}
    </AdminShell>
  );
}
