import { ViewTransition } from "react";
import styles from "./ProductPage.module.css";

type Props = { photo?: { id: string; src: string; alt: string } };

// The product page while it loads: the same grid under a breadcrumb-high space, with the photo the card showed.
export function ProductSkeleton({ photo }: Props) {
  return (
    <div className="container" aria-busy="true">
      <div className={styles.crumbSpace} />
      <article className={styles.work}>
        <div className={styles.gallery}>
          <div className={styles.frame}>
            {photo && (
              <ViewTransition name={`work-${photo.id}`} share="morph" default="none">
                {/* eslint-disable-next-line @next/next/no-img-element -- the exact image the card already loaded */}
                <img className={styles.still} src={photo.src} alt={photo.alt} />
              </ViewTransition>
            )}
          </div>
        </div>
        <div className={styles.info} />
      </article>
    </div>
  );
}
