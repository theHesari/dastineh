import { getArtist } from "@/api/artists";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { Section } from "@/components/Section/Section";
import { copy } from "@/copy";

// Under the product: the maker's other works in a margin section (DESIGN-SYSTEM §3); nothing when there are none.
export async function FromArtist({ artistId, workId }: { artistId: string; workId: string }) {
  const artist = await getArtist(artistId);
  const works = artist?.works.filter((w) => w.id !== workId).slice(0, 3) ?? [];
  if (!artist || !works.length) return null;
  return (
    <Section id="from-artist" title={copy.shop.fromArtist} sub={copy.shop.fromArtistSub(artist.name)} more={{ href: `/artists/${artist.id}`, label: copy.home.more }}>
      <ResultsGrid works={works} fill />
    </Section>
  );
}
