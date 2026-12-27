import Link from "next/link";
import type { UserOps } from "@/api/adminDetails";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { OrderList } from "@/components/OrderList/OrderList";
import { copy } from "@/copy";
import { teamMember } from "@/features/team/actions";
import { toPersianDigits } from "@/lib/digits";
import { Pill } from "./Pill";
import { ui } from "./styles";

const U = copy.ops.user;
const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

// F-21.R15–R16: one person — mobile, role, orders; the team can add them to the team or take them off (not themselves).
export function UserOpsView({ user: u, self }: { user: UserOps; self: boolean }) {
  const role = u.team ? "team" : u.artistId ? "artist" : "buyer";
  return (
    <>
      <Link className={ui.back} href="/admin/users"><Icon name="back" size={16} />{copy.ops.back.users}</Link>
      <div className={ui.head}>
        <div><h1>{u.name}</h1><p className={ui.muted}><bdi dir="ltr">{toPersianDigits(u.phone)}</bdi>{copy.common.metaSeparator}{day.format(u.joined)}</p></div>
        <div className={ui.rowActions}>
          <Pill tone={u.team ? "seal" : undefined}>{copy.admin.users.role[role]}</Pill>
          {u.artistId && <Link className={ui.link} href={`/admin/artists/${u.artistId}`}>{U.artist}</Link>}
          {self ? <span className={ui.muted}>{U.you}</span> : (
            <form action={teamMember}><input type="hidden" name="id" value={u.id} /><input type="hidden" name="on" value={u.team ? "0" : "1"} />
              <Button type="submit" variant="outline">{u.team ? U.removeTeam : U.addTeam}</Button></form>
          )}
        </div>
      </div>
      <section aria-labelledby="u-orders"><h2 id="u-orders">{U.orders}</h2>
        {u.orders.length ? <OrderList orders={u.orders.map(({ createdAt, ...o }) => ({ ...o, date: day.format(createdAt), titles: [] }))} /> : <p className={ui.muted}>{U.noOrders}</p>}
      </section>
    </>
  );
}
