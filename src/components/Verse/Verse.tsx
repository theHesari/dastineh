import styles from "./Verse.module.css";

type Props = { text: string; poet: string; mode?: "hero" | "quiet" };

// Verses only from BRAND-SPEC §4, spelled as Ganjoor.
export function Verse({ text, poet, mode = "quiet" }: Props) {
  return (
    <blockquote className={`${styles.verse} ${styles[mode]}`}>
      <p>{text}</p>
      <cite>{poet}</cite>
    </blockquote>
  );
}
