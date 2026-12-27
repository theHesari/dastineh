import { Button } from "@/components/Button/Button";
import { DoorArt } from "@/components/DoorArt/DoorArt";
import { copy } from "@/copy";
import styles from "./Doors.module.css";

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
    <section className={styles.doors} aria-labelledby="chooser-title">
      <h1 id="chooser-title" className="visually-hidden">{h.title}</h1>
      {doors.map((door) => (
        <div key={door.side} className={`${styles.door} ${door.side === "artist" ? "side-artist" : ""}`}>
          <DoorArt side={door.side} size={96} />
          <blockquote className={styles.verse}>
            <p>{door.verse}</p>
            <cite>{door.poet}</cite>
          </blockquote>
          <Button variant="secondary" icon="arrow" href={door.href} prefetch={false}>{door.label}</Button>
        </div>
      ))}
    </section>
  );
}
