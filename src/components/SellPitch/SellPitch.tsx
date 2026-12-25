import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { Steps } from "../Steps/Steps";
import { Verse } from "../Verse/Verse";
import styles from "./SellPitch.module.css";

export function SellPitch() {
  const h = copy.home.hero;
  const s = copy.sell;
  return (
    <>
      <section className={styles.band} aria-labelledby="sell-title">
        <div className={`container ${styles.hero}`}>
        <h1 id="sell-title" className="visually-hidden">{h.title}</h1>
        <Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />
        <Steps items={h.steps} />
        <div><Button variant="artist" href="/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist">{h.startSelling}</Button></div>
        </div>
      </section>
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
        <div className={styles.fees}>
          <h3>{s.feesTitle}</h3>
          <p>{s.fees}</p>
        </div>
      </section>
    </>
  );
}
