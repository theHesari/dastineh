import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { SellProcess } from "../SellProcess/SellProcess";
import { SellTerms } from "../SellTerms/SellTerms";
import { Verse } from "../Verse/Verse";
import styles from "./SellPitch.module.css";

// /sell mirrors /shop (owner request): half a page of air, the verse, one action; then the process, reasons and terms.
export function SellPitch() {
  const h = copy.home.hero;
  const s = copy.sell;
  return (
    <>
      <section className={`container ${styles.hero}`} aria-labelledby="sell-title">
        <h1 id="sell-title" className="visually-hidden">{h.title}</h1>
        <Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />
        <Button variant="artist" href="/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist">{h.startSelling}</Button>
      </section>
      <SellProcess />
      <section className={`container ${styles.section}`} aria-labelledby="sell-why">
        <h2 id="sell-why">{s.whyTitle}</h2>
        <div className={styles.why}>
          {s.why.map((w) => (
            <div key={w.title} className={styles.point}>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
          ))}
        </div>
      </section>
      <SellTerms />
    </>
  );
}
