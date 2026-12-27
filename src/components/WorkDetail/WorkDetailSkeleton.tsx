import { ViewTransition } from "react";
import styles from "./WorkDetail.module.css";

type Props = { photo?: { id: string; src: string; alt: string } };

// The product page while it loads: the same two columns, with the photo the card showed when there is one.
export function WorkDetailSkeleton({ photo }: Props) {
  return (
    <article className={styles.work} aria-busy="true">
      <div className={styles.gallery}>
        <div className={styles.media}>
          {photo && (
            <ViewTransition name={`work-${photo.id}`} share="morph" default="none">
              {/* eslint-disable-next-line @next/next/no-img-element -- the exact image the card already loaded */}
              <img src={photo.src} alt={photo.alt} />
            </ViewTransition>
          )}
        </div>
      </div>
      <div className={styles.info} />
    </article>
  );
}
