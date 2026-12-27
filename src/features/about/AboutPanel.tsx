import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import type { ArtistDetail } from "@/types/listing";

// F-12: the story buyers read, with a way to edit it. Content only: the dashboard puts it in a margin Section.
export function AboutPanel({ artist }: { artist: ArtistDetail }) {
  const c = copy.about;
  return (
    <div className="grid justify-items-start gap-4">
      {artist.bio ? <p className="whitespace-pre-line">{artist.bio}</p> : <p className="text-stone">{c.sub}</p>}
      <Button variant="text" icon="arrow" href="/dashboard/about" className="px-0">{c.edit}</Button>
    </div>
  );
}
