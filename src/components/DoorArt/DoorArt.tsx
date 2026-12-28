import { flat, TwoTone, type Drawing } from "../OccasionArt/TwoTone";

// The chooser's two doors in the «دو رنگِ هر سمت» drawings (ui-kit/js/art.js): a glazed jar with a small tag in the
// buyer's turquoise (something handmade to take home) and a pot rising on the wheel in the artist's indigo, with two
// lines of motion (the maker at work).
const drawings: Record<"buyer" | "artist", Drawing> = {
  buyer: {
    fills: (
      <>
        <path d="M53 26h14v9c0 5 15 11 15 33 0 19-10 32-22 32s-22-13-22-32c0-22 15-28 15-33z" className={flat.sealTint} />
        <path d="M41 62c12 5 26 5 38 0l1.2 14c-13 5-27 5-40 0z" className={flat.seal} />
        <rect x="84" y="46" width="12" height="12" rx="1.5" className={flat.seal} />
      </>
    ),
    lines: (
      <>
        <path d="M50 26h20M53 26v9c0 5-15 11-15 33 0 19 10 32 22 32s22-13 22-32c0-22-15-28-15-33v-9" />
        <path d="M41 62c12 5 26 5 38 0M40 76c13 5 27 5 40 0" />
        <path d="M42 106h36" />
        <path d="M80 40l8 8" />
        <rect x="84" y="46" width="12" height="12" rx="1.5" />
      </>
    ),
  },
  artist: {
    fills: (
      <>
        <path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92c0 4-15 7-34 7s-34-3-34-7z" className={flat.indigo} />
        <ellipse cx="60" cy="92" rx="34" ry="7" className={flat.indigoTint} />
        <path d="M45 46c-4 24 2 44 15 44s19-20 15-44z" className={flat.indigoTint} />
      </>
    ),
    lines: (
      <>
        <path d="M45 46c-4 24 2 44 15 44s19-20 15-44" />
        <ellipse cx="60" cy="46" rx="15" ry="4" />
        <ellipse cx="60" cy="92" rx="34" ry="7" />
        <path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92" />
        <path d="M14 84c-3 5-3 11 0 16M106 84c3 5 3 11 0 16" className="stroke-indigo" />
      </>
    ),
  },
};

// 112px on the doors (kit).
export function DoorArt({ side, size = 112 }: { side: keyof typeof drawings; size?: number }) {
  return <TwoTone drawing={drawings[side]} size={size} />;
}
