import { getArtist } from "@/api/artists";
import { ProductRow } from "@/components/ProductRow/ProductRow";
import { copy } from "@/copy";

// Under the product: the maker's other works in one sliding row (DESIGN-SYSTEM §10); nothing when there are none.
export async function FromArtist({ artistId, workId }: { artistId: string; workId: string }) {
  const artist = await getArtist(artistId);
  const works = artist?.works.filter((w) => w.id !== workId).slice(0, 12) ?? [];
  if (!artist || !works.length) return null;
  return (
    <ProductRow id="from-artist" title={copy.shop.fromArtist} lead={copy.shop.fromArtistSub(artist.name)}
      more={{ href: `/artists/${artist.id}`, label: copy.home.more }} works={works} />
  );
}
