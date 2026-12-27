import type { ReactNode } from "react";
import { getArtistOps } from "@/api/adminDetails";
import { getOwnPlan } from "@/api/plans";
import { getVerification } from "@/api/verification";
import { AccountHead } from "@/components/AccountHead/AccountHead";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { Ledger } from "@/components/Ledger/Ledger";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { Section } from "@/components/Section/Section";
import { VerifiedBadge } from "@/components/VerifiedBadge/VerifiedBadge";
import { copy } from "@/copy";
import { AboutPanel } from "@/features/about/AboutPanel";
import { PlanPicker } from "@/features/plan/PlanPicker";
import { PlanStep } from "@/features/plan/PlanStep";
import form from "./FormPage.module.css";
import { VerificationPanel } from "@/features/verification/VerificationPanel";
import { formatToman } from "@/lib/money";
import type { ArtistDetail } from "@/types/listing";
import { ForgetPublished } from "./ForgetPublished";
import styles from "./Dashboard.module.css";

type Props = { artist: ArtistDetail; userId: string; published: boolean; orders: ReactNode; signOut: ReactNode };

// The artist's «حساب من»: works, story, verification, «طرح من», their own orders, and sales with earnings.
// One indigo primary on the screen: «کار تازه بگذارید» in the head.
export async function ArtistAccount({ artist, userId, published, orders, signOut }: Props) {
  const d = copy.dashboard;
  const [plan, ops, asked] = await Promise.all([getOwnPlan(userId), getArtistOps(artist.id), getVerification(artist.id)]);
  // F-17.R14: an artist who has not chosen a plan takes the plan step first, in place of the account.
  if (!plan) return <div className={`container page-pad ${form.page}`}><PlanStep /></div>;
  // An artist verified before requests were tracked (seeded, or set by the team) has no request row: their status is
  // still «تأیید شد», never an offer to ask again while the badge shows above.
  const verification = asked ?? (artist.verified ? { status: "approved" as const, reason: null, updatedAt: new Date(0) } : null);
  const f = copy.ops.artist.figures;
  const money = ops ? [ops.sales, ops.commission, ops.subscription, ops.sales - ops.commission - ops.subscription] : [0, 0, 0, 0];
  const shown = artist.works.filter((w) => !w.hidden);
  const hidden = artist.works.filter((w) => w.hidden);
  const success = copy.artist.alerts.success;
  // F-12.R24: each of the artist's works (shown or hidden by the team) has its «ویرایش».
  const edit = (w: { id: string; title: string }) => (
    <Button variant="text" href={`/dashboard/works/${w.id}/edit`} aria-label={d.editWorkOf(w.title)} className={styles.flush}>{d.editWork}</Button>
  );
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  const actions = (
    <>
      <Button variant="artist" href="/dashboard/works/new">{d.newWork}</Button>
      <Button variant="text" icon="arrow" href={`/artists/${artist.id}`}>{d.myPage}</Button>
      {signOut}
    </>
  );
  return (
    <>
      <AccountHead name={artist.name} photoUrl={artist.photoUrl} meta={meta} badge={artist.verified ? <VerifiedBadge /> : null} actions={actions} />
      {published && <><div className={`container ${styles.alert}`}><Alert tone="success" title={success.title} body={success.body} /></div><ForgetPublished /></>}
      <Section id="dash-works" title={d.myWorks} sub={d.worksSub}>
        {shown.length ? <ResultsGrid works={shown} fill cardAction={edit} /> : <EmptyState text={hidden.length ? d.allHidden : d.noWorks} />}
        {hidden.length > 0 && (
          <div className={styles.hidden}>
            <p className={styles.later}>{d.hidden}</p>
            <ul className={styles.hiddenList}>{hidden.map((w) => <li key={w.id} className={styles.hiddenItem}>{w.title}{edit(w)}</li>)}</ul>
          </div>
        )}
      </Section>
      <Section id="dash-story" title={d.storyTitle} sub={d.storySub}><AboutPanel artist={artist} /></Section>
      <Section id="dash-verify" title={copy.verification.title} sub={d.verifySub}><VerificationPanel verification={verification} /></Section>
      <Section id="dash-plan" title={copy.ops.plan.title} sub={copy.ops.plan.sub}><PlanPicker current={plan} /></Section>
      {orders}
      <Section id="dash-orders" title={d.orders} sub={d.ordersSub}>
        {/* F-12.R22: the artist's own sales, Dastineh's commission and subscription, and the net paid to them (as the admin sees it). */}
        <div className={styles.hidden}>
          <Ledger figures={[f.sales, f.commission, f.subscription, f.net].map((label, k) => ({ label, value: formatToman(money[k]) }))} />
          <p className={styles.later}>{d.ordersLater}</p>
        </div>
      </Section>
      <div className={styles.end} />
    </>
  );
}
