import Image from "next/image";
import { Section } from "@/components/Section/Section";
import { copy } from "@/copy";
import { sellMaker } from "./makers";
import styles from "./SellArtist.module.css";

// F-03 artist line (kit .al): a square portrait on 3 columns, one sentence from their story on the next 6; the
// section's «داستان کامل» leads to their page. A different maker than the hero.
export async function SellArtist() {
  const m = await sellMaker(0);
  if (!m) return null;
  const a = m.artist;
  return (
    <Section id="artist-sell" title={copy.sell.makers} sub={copy.sell.makersSub} more={{ href: `/artists/${a.id}`, label: copy.home.fullStory }}>
      <figure className={styles.line}>
        {a.photoUrl && <span className={styles.photo}><Image src={a.photoUrl} alt="" fill sizes="(min-width: 900px) 20vw, 50vw" /></span>}
        <div className={styles.text}>
          <blockquote>«{m.line}»</blockquote>
          <figcaption><strong>{a.name}</strong><span>{[a.craft, a.city].filter(Boolean).join(copy.common.listSeparator)}</span></figcaption>
        </div>
      </figure>
    </Section>
  );
}
