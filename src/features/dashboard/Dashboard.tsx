import { getArtistForUser } from "@/api/artists";
import { listMyOrders } from "@/api/orders";
import { AccountHead } from "@/components/AccountHead/AccountHead";
import { Button } from "@/components/Button/Button";
import { OrderList } from "@/components/OrderList/OrderList";
import { Section } from "@/components/Section/Section";
import { SideBand } from "@/components/SideBand/SideBand";
import { copy } from "@/copy";
import { signOut } from "@/features/auth/actions";
import { requireUser } from "@/features/auth/session";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { ArtistAccount } from "./ArtistAccount";
import styles from "./Dashboard.module.css";

const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

// F-12.R20 «حساب من»: the account head, then margin sections like the landings. The header renders here because the
// side is known only once the account is read: an artist's whole screen (logo included) takes the indigo accent.
export async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser("/dashboard");
  const [artist, params, orders] = await Promise.all([getArtistForUser(user.id), searchParams, listMyOrders(user.id)]);
  const d = copy.dashboard;
  // F-12.R21: anyone who ordered sees their orders (buyers first, artists among their sections).
  const mine = orders.length > 0 && (
    <Section id="dash-my-orders" title={d.myOrders} sub={d.myOrdersSub}>
      <OrderList orders={orders.map(({ createdAt, ...o }) => ({ ...o, date: day.format(createdAt) }))} />
    </Section>
  );
  const out = <form action={signOut}><Button type="submit" variant="text">{copy.auth.signOut}</Button></form>;
  // F-12.R23: a buyer renames themselves here; an artist does it with their story («ویرایش معرفی»).
  const buyerActions = <><Button variant="text" href="/dashboard/name">{d.editName}</Button>{out}</>;
  return (
    <div className={`${styles.frame} ${artist ? "side-artist" : ""}`}>
      <SiteHeader />
      <main>
        {artist ? (
          <ArtistAccount artist={artist} userId={user.id} published={Boolean(params.published)} orders={mine} signOut={out} />
        ) : (
          <>
            <AccountHead name={user.name} actions={buyerActions} />
            {mine}
            <Section id="dash-basket" title={d.basket} sub={d.basketSub}>
              <div><Button variant="text" icon="arrow" href="/cart" className={styles.flush}>{copy.common.cart.view}</Button></div>
            </Section>
            <SideBand side="artist" title={copy.home.sections.sellTitle} body={d.notArtist} action={d.toSell} />
          </>
        )}
      </main>
    </div>
  );
}
