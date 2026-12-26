import type { Listing } from "@/types/listing";

// Shared SELECT columns and row → Listing mapping for works joined with artists.
export type WorkRow = {
  id: string; title: string; price: number; stock?: number; image_url: string | null; image_alt?: string | null; placeholder_icon: string | null;
  artist_id: string; artist_name: string; craft: string; city: string; verified: boolean; signature_url: string | null; photo_url?: string | null;
};

export const toListing = (r: WorkRow): Listing => ({
  id: r.id,
  title: r.title,
  price: r.price,
  ...(r.stock === undefined ? {} : { stock: r.stock }),
  image: r.image_url ? { src: r.image_url, alt: r.image_alt || r.title } : undefined,
  placeholderIcon: (r.placeholder_icon ?? undefined) as Listing["placeholderIcon"],
  artist: { id: r.artist_id, name: r.artist_name, craft: r.craft ?? "", city: r.city ?? "", verified: r.verified, signatureUrl: r.signature_url ?? undefined, photoUrl: r.photo_url ?? undefined },
});
