import Image from "next/image";
import { Fragment } from "react";
import { copy } from "@/copy";
import type { Artist } from "@/types/listing";
import { Icon } from "../Icon/Icon";

// A round 64px portrait (sand until there is a photo), then the name, craft · city and the signature.
export function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <div className="flex min-w-0 items-center justify-center gap-4 text-start">
      <span className="grid size-16 flex-none place-items-center overflow-hidden rounded-full bg-sand text-stone [&_img]:size-full [&_img]:object-cover">
        {artist.photoUrl ? <Image src={artist.photoUrl} alt="" width={64} height={64} /> : <Icon name="user" size={28} />}
      </span>
      <span className="grid min-w-0 gap-[2px]">
        <span className="font-semibold wrap-anywhere">{artist.name}</span>
        {(artist.craft || artist.city) && (
          <span className="text-(length:--text-small) wrap-anywhere text-stone">
            {[artist.craft, artist.city].filter(Boolean).map((p, i) => <Fragment key={i}>{i > 0 && copy.common.metaSeparator}<bdi>{p}</bdi></Fragment>)}
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {artist.signatureUrl && <img className="h-10 w-auto" src={artist.signatureUrl} alt="" />}
      </span>
    </div>
  );
}
