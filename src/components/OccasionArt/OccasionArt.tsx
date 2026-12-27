import styles from "./OccasionArt.module.css";

// F-19.R4: thin line drawings in ink with one palette accent; concept art until the illustrator's arrives.
const drawings: Record<string, React.ReactNode> = {
  yalda: (
    <>
      <path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z" />
      <path d="M52 30l8-12 8 12" />
      <g className={styles.accent}>{[[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" />)}</g>
    </>
  ),
  nowruz: (
    <>
      <path d="M26 92h68l-6 14H32z" />
      {[34, 44, 54, 64, 74, 84].map((x, i) => <path key={x} d={`M${x} 92c${i % 2 ? 4 : -4}-18 ${i % 2 ? -2 : 2}-34 ${i % 2 ? 6 : -6}-52`} />)}
      <path className={styles.accentLine} d="M30 98h60" />
    </>
  ),
  gift: (
    <>
      <rect x="28" y="50" width="64" height="52" rx="2" />
      <path d="M24 50h72v-12H24zM60 38v64" />
      <path className={styles.accentLine} d="M60 38c-10-16-28-10-18 0M60 38c10-16 28-10 18 0" />
    </>
  ),
};

export function OccasionArt({ slug, size = "large" }: { slug: string; size?: "large" | "small" }) {
  const art = drawings[slug];
  if (!art) return null;
  return <svg className={`${styles.art} ${styles[size]}`} viewBox="0 0 120 120" aria-hidden="true" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{art}</svg>;
}
