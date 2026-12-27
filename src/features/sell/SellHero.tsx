import { Button } from "@/components/Button/Button";
import { LandingHero } from "@/components/LandingHero/LandingHero";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { sellMaker } from "./makers";

export const START_HREF = "/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist";

// F-03 (kit /sell): /shop's hero in indigo — the verse, one line and the page's one action; a maker's hands at work.
export async function SellHero() {
  const h = copy.home.hero;
  const m = await sellMaker(1);
  const maker = m?.artist.photoUrl ? { href: `/artists/${m.artist.id}`, photo: m.artist.photoUrl, caption: copy.home.hands(m.artist.name, m.artist.craft, m.artist.city) } : null;
  return (
    <LandingHero id="sell-title" title={h.title} side="sell" maker={maker}
      verse={<Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />}
      action={<>
        <p className="lead">{copy.sell.heroLine}</p>
        <div className="flex flex-wrap items-center gap-4 max-sm:grid max-sm:w-full max-sm:justify-items-start">
          <Button variant="artist" icon="arrow" href={START_HREF}>{h.startSelling}</Button>
          <Button variant="text" href="#sell-terms">{copy.sell.plansLink}</Button>
        </div>
      </>} />
  );
}
