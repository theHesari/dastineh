import styles from "./DoorArt.module.css";

// Brand §6.3: thin ink line drawings with one side accent, the same hand as OccasionArt. Concept art until the illustrator's.
const drawings = {
  // A glazed jar with a small seal-red tag: something handmade to take home.
  buyer: (
    <>
      <path d="M50 26h20M53 26v9c0 5-15 11-15 33 0 19 10 32 22 32s22-13 22-32c0-22-15-28-15-33v-9" />
      <path d="M41 62c12 5 26 5 38 0M40 76c13 5 27 5 40 0" />
      <path d="M42 106h36" />
      <path className={styles.seal} d="M80 40l8 8" />
      <rect className={styles.seal} x="84" y="46" width="12" height="12" rx="1.5" />
    </>
  ),
  // A pot rising on the wheel, with two indigo lines of motion: the maker at work.
  artist: (
    <>
      <path d="M45 46c-4 24 2 44 15 44s19-20 15-44" />
      <ellipse cx="60" cy="46" rx="15" ry="4" />
      <ellipse cx="60" cy="92" rx="34" ry="7" />
      <path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92" />
      <path className={styles.indigo} d="M14 84c-3 5-3 11 0 16M106 84c3 5 3 11 0 16" />
    </>
  ),
};

export function DoorArt({ side, size = 96 }: { side: keyof typeof drawings; size?: number }) {
  return (
    <svg className={styles.art} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {drawings[side]}
    </svg>
  );
}
