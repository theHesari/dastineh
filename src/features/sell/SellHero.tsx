import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button/Button";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { sellMaker } from "./makers";
import styles from "./SellHero.module.css";

export const START_HREF = "/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist";

// F-03 (kit /sell): the verse, one line and the page's one indigo action on 7 columns; a maker's hands at work in the
// 4:5 cream frame on the last 5, credited and linked to their page.
export async function SellHero() {
  const h = copy.home.hero;
  const m = await sellMaker(1);
  const caption = m && copy.home.hands(m.artist.name, m.artist.craft, m.artist.city);
  return (
    <section className={`container grid-12 ${styles.hero}`} aria-labelledby="sell-title">
      <div className={styles.text}>
        <h1 id="sell-title" className="visually-hidden">{h.title}</h1>
        <Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />
        <p className="lead">{copy.sell.heroLine}</p>
        <div className={styles.acts}>
          <Button variant="artist" icon="arrow" href={START_HREF}>{h.startSelling}</Button>
          <Button variant="text" href="#sell-terms">{copy.sell.plansLink}</Button>
        </div>
      </div>
      {m?.artist.photoUrl && caption && (
        <figure className={styles.photo}>
          <span className={styles.frame}><Image src={m.artist.photoUrl} alt="" fill priority sizes="(min-width: 900px) 40vw, 100vw" /></span>
          <figcaption><Link href={`/artists/${m.artist.id}`}>{caption}</Link></figcaption>
        </figure>
      )}
    </section>
  );
}
