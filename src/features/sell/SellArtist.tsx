import { ArtistLine } from "@/components/ArtistLine/ArtistLine";
import { Section } from "@/components/Section/Section";
import { copy } from "@/copy";
import { sellMaker } from "./makers";

// F-03 artist line: the same block as /shop's (kit .al); the section's «داستان کامل» leads to their page. A different
// maker than the hero.
export async function SellArtist() {
  const m = await sellMaker(0);
  if (!m) return null;
  return (
    <Section id="artist-sell" title={copy.sell.makers} sub={copy.sell.makersSub} more={{ href: `/artists/${m.artist.id}`, label: copy.home.fullStory }}>
      <ArtistLine artist={m.artist} line={m.line} />
    </Section>
  );
}
