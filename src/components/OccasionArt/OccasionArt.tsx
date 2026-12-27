import { flat, HandPrint, type Drawing } from "./HandPrint";

// F-19.R4: one «چاپ دستی» drawing per sample occasion (ui-kit/js/art.js): a pomegranate (yalda), sprouting sabzeh in its
// dish (nowruz), a wrapped present (gift). Concept art until the illustrator's arrives.
const seeds = [[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]];
const sprouts = ["M34 92c-4-18 2-34-6-52", "M44 92c4-18-2-34 6-52", "M54 92c-4-18 2-34-6-52", "M64 92c4-18-2-34 6-52", "M74 92c-4-18 2-34-6-52", "M84 92c4-18-2-34 6-52"];

const drawings: Record<string, Drawing> = {
  yalda: {
    print: (
      <>
        <path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z" className={flat.clay} />
        <path d="M52 30l8-12 8 12z" className={flat.clay} />
      </>
    ),
    lines: (
      <>
        <path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z" />
        <path d="M52 30l8-12 8 12" />
        {seeds.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="fill-cream" />)}
      </>
    ),
  },
  nowruz: {
    print: (
      <>
        <path d="M32 92C30 72 34 54 38 42C44 52 48 48 52 38C57 50 61 46 66 40C70 50 75 48 80 42C85 58 88 76 88 92Z" className={flat.seal} />
        <path d="M26 92h68l-6 14H32z" className={flat.clay} />
      </>
    ),
    lines: (
      <>
        <path d="M26 92h68l-6 14H32z" />
        {sprouts.map((d) => <path key={d} d={d} />)}
        <path d="M30 98h60" className="stroke-cream" />
      </>
    ),
  },
  gift: {
    print: (
      <>
        <rect x="28" y="50" width="64" height="52" className={flat.clay} />
        <path d="M24 38h72v12H24z" className={flat.seal} />
        <rect x="55" y="38" width="10" height="64" className={flat.cream} />
      </>
    ),
    lines: (
      <>
        <rect x="28" y="50" width="64" height="52" rx="2" />
        <path d="M24 50h72v-12H24zM60 38v64" />
        <path d="M60 38c-10-16-28-10-18 0M60 38c10-16 28-10 18 0" />
      </>
    ),
  },
};

// large: the occasion page's head, 160px (96px on phones); small: a tile's cream frame (the tile sizes it).
const sizes = { large: "size-40 max-sm:size-24", small: "size-22" };

export function OccasionArt({ slug, size = "large" }: { slug: string; size?: "large" | "small" }) {
  const art = drawings[slug];
  if (!art) return null;
  return <HandPrint drawing={art} className={sizes[size]} />;
}
