import { getArtistForUser } from "@/api/artists";
import { getVerification } from "@/api/verification";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { copy } from "@/copy";
import { signOut } from "@/features/auth/actions";
import { requireUser } from "@/features/auth/session";
import { AboutPanel } from "@/features/about/AboutPanel";
import { VerificationPanel } from "@/features/verification/VerificationPanel";
import styles from "./Dashboard.module.css";

// F-12 (Phase 3): works only; orders and earnings wait for online payment. Indigo primaries only.
export async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser("/dashboard");
  const [artist, params] = await Promise.all([getArtistForUser(user.id), searchParams]);
  const d = copy.dashboard;
  const signOutForm = (
    <form action={signOut}>
      <button type="submit" className={styles.signOut}>{copy.auth.signOut}</button>
    </form>
  );
  if (!artist) {
    return (
      <div className={styles.dash}>
        <div className={styles.head}><h1>{user.name}</h1>{signOutForm}</div>
        <EmptyState text={d.notArtist} actions={<Button variant="artistOutline" href="/sell">{d.toSell}</Button>} />
      </div>
    );
  }
  const success = copy.artist.alerts.success;
  const verification = await getVerification(artist.id);
  const shown = artist.works.filter((w) => !w.hidden);
  const hidden = artist.works.filter((w) => w.hidden);
  return (
    <div className={styles.dash}>
      <div className={styles.head}><h1>{artist.name}</h1>{signOutForm}</div>
      {params.published && <Alert tone="success" title={success.title} body={success.body} />}
      <section className={styles.section} aria-labelledby="dash-works">
        <div className={styles.head}>
          <h2 id="dash-works">{d.myWorks}</h2>
          {shown.length > 0 && <Button variant="artist" href="/dashboard/works/new">{d.newWork}</Button>}
        </div>
        {shown.length ? (
          <ResultsGrid works={shown} />
        ) : (
          <EmptyState text={hidden.length ? d.allHidden : d.noWorks} actions={<Button variant="artist" href="/dashboard/works/new">{d.newWork}</Button>} />
        )}
      </section>
      {hidden.length > 0 && (
        <section className={styles.section} aria-labelledby="dash-hidden">
          <p id="dash-hidden" className={styles.later}>{d.hidden}</p>
          <ul className={styles.hiddenList}>{hidden.map((w) => <li key={w.id}>{w.title}</li>)}</ul>
        </section>
      )}
      <AboutPanel artist={artist} />
      <VerificationPanel verification={verification} />
      <p className={styles.later}>{d.ordersLater}</p>
    </div>
  );
}
