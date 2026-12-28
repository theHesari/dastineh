import { flat, TwoTone, type Drawing } from "./TwoTone";

// F-19.R4: one «دو رنگِ هر سمت» drawing per sample occasion in the buyer's turquoise and its tint (ui-kit/js/art.js):
// a pomegranate (yalda), sprouting sabzeh in its dish (nowruz), a wrapped present (gift). Concept art until the illustrator's arrives.
const seeds = [[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]];
const sprouts = ["M34 92c-4-18 2-34-6-52", "M44 92c4-18-2-34 6-52", "M54 92c-4-18 2-34-6-52", "M64 92c4-18-2-34 6-52", "M74 92c-4-18 2-34-6-52", "M84 92c4-18-2-34 6-52"];

const drawings: Record<string, Drawing> = {
  yalda: {
    fills: (
      <>
        <path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z" className={flat.sealTint} />
        <path d="M52 30l8-12 8 12z" className={flat.sealTint} />
      </>
    ),
    lines: (
      <>
        <path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z" />
        <path d="M52 30l8-12 8 12" />
        {seeds.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className={flat.seal} />)}
      </>
    ),
  },
  nowruz: {
    fills: (
      <>
        <path d="M32 92C30 72 34 54 38 42C44 52 48 48 52 38C57 50 61 46 66 40C70 50 75 48 80 42C85 58 88 76 88 92Z" className={flat.sealTint} />
        <path d="M26 92h68l-6 14H32z" className={flat.sealTint} />
      </>
    ),
    lines: (
      <>
        <path d="M26 92h68l-6 14H32z" />
        {sprouts.map((d) => <path key={d} d={d} />)}
        <path d="M30 98h60" className="stroke-seal" />
      </>
    ),
  },
  gift: {
    fills: (
      <>
        <rect x="28" y="50" width="64" height="52" className={flat.sealTint} />
        <path d="M24 38h72v12H24z" className={flat.seal} />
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

// large: the occasion page's head, 160px (96px on phones); small: an occasion tile's cream frame (the tile sizes it).
const sizes = { large: "size-40 max-sm:size-24", small: "size-22" };

export function OccasionArt({ slug, size = "large" }: { slug: string; size?: "large" | "small" }) {
  const art = drawings[slug];
  if (!art) return null;
  return <TwoTone drawing={art} className={sizes[size]} />;
}
