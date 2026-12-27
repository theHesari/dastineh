type Props = { text: string; poet: string; mode?: "hero" | "quiet" };

// hero: the landing heading's verse (LandingHero sets its display voice); quiet: a lead-size line in stone.
const line = {
  hero: "text-(length:--text-display) leading-[1.6] font-semibold whitespace-pre-line text-balance text-ink",
  quiet: "text-(length:--text-lead) leading-[2] text-stone",
};

// Verses only from BRAND-SPEC §4, spelled as Ganjoor.
export function Verse({ text, poet, mode = "quiet" }: Props) {
  return (
    <blockquote className="m-0 grid gap-2">
      <p className={line[mode]}>{text}</p>
      <cite className="text-(length:--text-small) text-stone not-italic">{poet}</cite>
    </blockquote>
  );
}
