import { Button } from "@/components/Button/Button";
import { DoorArt } from "@/components/DoorArt/DoorArt";
import { copy } from "@/copy";
import { cn } from "@/lib/utils";

// Two doors fill the first screen (the footer follows); a sand hairline between them (above the second on phones).
const doorsBox = "container grid min-h-[calc(100svh-var(--header-h)-1px)] auto-rows-fr grid-cols-1 min-[760px]:auto-rows-auto min-[760px]:grid-cols-2 min-[760px]:gap-x-(--gutter)";
const doorBox = "grid content-center justify-items-center gap-6 py-8 text-center min-[760px]:py-16";
const between = "border-t border-sand min-[760px]:border-t-0 min-[760px]:border-s";

// The chooser (DESIGN-SYSTEM §3: the one centred screen): two equal doors split by a hairline, each a line drawing,
// its verse and a secondary button; no primary, so neither side outweighs the other. Doors never prefetch: /go/* sets
// the remembered path (TECHNICAL-SPEC §9.2).
export function Doors() {
  const h = copy.home.hero;
  const d = copy.home.chooser;
  const doors = [
    { side: "buyer", verse: h.buyerVerse, poet: h.buyerPoet, href: "/go/shop", label: d.buyerDoor },
    { side: "artist", verse: h.artistVerse, poet: h.artistPoet, href: "/go/sell", label: d.artistDoor },
  ] as const;
  return (
    <section className={doorsBox} aria-labelledby="chooser-title">
      <h1 id="chooser-title" className="visually-hidden">{h.title}</h1>
      {doors.map((door, i) => (
        <div key={door.side} className={cn(doorBox, i > 0 && between, door.side === "artist" && "side-artist")}>
          <DoorArt side={door.side} />
          <blockquote className="m-0 grid justify-items-center gap-2">
            <p className="max-w-[18ch] font-display text-title leading-[1.3] font-extrabold text-balance">{door.verse}</p>
            <cite className="text-caption not-italic text-stone">{door.poet}</cite>
          </blockquote>
          <Button variant="secondary" icon="arrow" href={door.href} prefetch={false}>{door.label}</Button>
        </div>
      ))}
    </section>
  );
}
