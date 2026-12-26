import type { IconName } from "@/components/Icon/Icon";

export interface Artist {
  id: string;
  name: string;
  craft: string;
  city: string;
  verified: boolean;
  signatureUrl?: string;
  photoUrl?: string; // workshop or hands photo (F-07)
}

export interface Term {
  slug: string;
  name: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  artist: Artist;
  image?: { src: string; alt: string };
  placeholderIcon?: IconName;
  hidden?: boolean; // only on the artist's own dashboard
}

export interface WorkDetail extends Listing {
  description: string | null;
  materials: string | null;
  dimensions: string | null;
  stock: number;
  artistBio: string | null;
  category: Term;
  occasions: Term[];
}

export interface ArtistDetail extends Artist {
  bio: string | null;
  works: Listing[];
}
