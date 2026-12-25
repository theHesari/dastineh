import type { IconName } from "@/components/Icon/Icon";

export interface Artist {
  id: string;
  name: string;
  craft: string;
  city: string;
  verified: boolean;
  signatureUrl?: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  artist: Artist;
  image?: { src: string; alt: string };
  placeholderIcon?: IconName;
}
