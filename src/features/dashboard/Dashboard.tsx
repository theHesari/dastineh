import { getArtistForUser } from "@/api/artists";
import { listMyOrders } from "@/api/orders";
import { getOwnPlan } from "@/api/plans";
import { getArtistOps } from "@/api/adminDetails";
import { Ledger } from "@/components/Ledger/Ledger";
import { formatToman } from "@/lib/money";
import { getVerification } from "@/api/verification";
import { AccountHead } from "@/components/AccountHead/AccountHead";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { OrderList } from "@/components/OrderList/OrderList";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { Section } from "@/components/Section/Section";
import { SideBand } from "@/components/SideBand/SideBand";
import { VerifiedBadge } from "@/components/VerifiedBadge/VerifiedBadge";
import { copy } from "@/copy";
import { signOut } from "@/features/auth/actions";
import { requireUser } from "@/features/auth/session";
import { AboutPanel } from "@/features/about/AboutPanel";
import { VerificationPanel } from "@/features/verification/VerificationPanel";
import { PlanPicker } from "@/features/plan/PlanPicker";
import { ForgetPublished } from "./ForgetPublished";
import styles from "./Dashboard.module.css";

const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

// F-12.R20 «حساب من» (owner's pick 2026-12-27, kit option الف): the account head, then margin sections like the landings.
// Artists: works, story, verification, orders (later). Buyers: the basket and the band inviting them to sell.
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
  if (!artist) {
    const s = copy.home.sections;
    return (
      <>
        <AccountHead name={user.name} actions={out} />
        {mine}
        <Section id="dash-basket" title={d.basket} sub={d.basketSub}>
          <Button variant="ghost" icon="arrow" href="/cart">{copy.common.cart.view}</Button>
        </Section>
        <SideBand side="artist" title={s.sellTitle} body={d.notArtist} action={d.toSell} />
      </>
    );
  }
  // An artist verified before requests were tracked (seeded, or set by the team) has no request row: their status is
  // still «تأیید شد», never an offer to ask again while the badge shows above.
  const [plan, ops] = await Promise.all([getOwnPlan(user.id), getArtistOps(artist.id)]);
  const f = copy.ops.artist.figures;
  const money = ops ? [ops.sales, ops.commission, ops.subscription, ops.sales - ops.commission - ops.subscription] : [0, 0, 0, 0];
  const verification = (await getVerification(artist.id)) ?? (artist.verified ? { status: "approved" as const, reason: null, updatedAt: new Date(0) } : null);
  const shown = artist.works.filter((w) => !w.hidden);
  const hidden = artist.works.filter((w) => w.hidden);
  const success = copy.artist.alerts.success;
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  const actions = (
    <>
      <Button variant="artist" href="/dashboard/works/new">{d.newWork}</Button>
      <Button variant="ghostArtist" icon="arrow" href={`/artists/${artist.id}`}>{d.myPage}</Button>
      {out}
    </>
  );
  return (
    <>
      <AccountHead name={artist.name} photoUrl={artist.photoUrl} meta={meta} badge={artist.verified ? <VerifiedBadge /> : null} actions={actions} />
      {params.published && <><div className={`container ${styles.alert}`}><Alert tone="success" title={success.title} body={success.body} /></div><ForgetPublished /></>}
      <Section id="dash-works" title={d.myWorks} sub={d.worksSub}>
        {shown.length ? <ResultsGrid works={shown} fill /> : <EmptyState text={hidden.length ? d.allHidden : d.noWorks} />}
        {hidden.length > 0 && (
          <div className={styles.hidden}>
            <p className={styles.later}>{d.hidden}</p>
            <ul className={styles.hiddenList}>{hidden.map((w) => <li key={w.id}>{w.title}</li>)}</ul>
          </div>
        )}
      </Section>
      <Section id="dash-story" title={d.storyTitle} sub={d.storySub}><AboutPanel artist={artist} /></Section>
      <Section id="dash-verify" title={copy.verification.title} sub={d.verifySub}><VerificationPanel verification={verification} /></Section>
      <Section id="dash-plan" title={copy.ops.plan.title} sub={copy.ops.plan.sub}><PlanPicker current={plan ?? "studio"} /></Section>
      {mine}
      <Section id="dash-orders" title={d.orders} sub={d.ordersSub}>
        {/* F-12.R22: the artist's own sales, Dastineh's commission and subscription, and the net paid to them (as the admin sees it). */}
        <Ledger figures={[f.sales, f.commission, f.subscription, f.net].map((label, k) => ({ label, value: formatToman(money[k]) }))} />
        <p className={styles.later}>{d.ordersLater}</p>
      </Section>
      <div className={styles.end} />
    </>
  );
}
