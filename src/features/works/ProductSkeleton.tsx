import { ViewTransition } from "react";
import { product } from "./productStyles";

type Props = { photo?: { id: string; src: string; alt: string } };

// The product page while it loads: the same grid under a breadcrumb-high space, with the photo the card showed.
export function ProductSkeleton({ photo }: Props) {
  return (
    <div className="container" aria-busy="true">
      <div className="h-[calc(var(--s-6)+1.6*var(--text-caption))]" />
      <article className={product.work}>
        <div className={product.gallery}>
          <div className={product.frame}>
            {photo && (
              <ViewTransition name={`work-${photo.id}`} share="morph" default="none">
                {/* eslint-disable-next-line @next/next/no-img-element -- the exact image the card already loaded */}
                <img className="absolute inset-0 size-full object-cover" src={photo.src} alt={photo.alt} />
              </ViewTransition>
            )}
          </div>
        </div>
        <div className={product.info} />
      </article>
    </div>
  );
}
