"use client";
import { useState } from "react";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import type { Listing } from "@/types/listing";
import { Button } from "../Button/Button";
import { ResultsGrid } from "../ResultsGrid/ResultsGrid";
import styles from "./ProductList.module.css";

type Props = {
  works: Listing[]; // everything loaded so far
  rows?: number; // works shown at first and added per click
  fill?: boolean; // equal columns (inside a landing Section)
  hasMoreRemote?: boolean; // the server has more beyond `works`
  loading?: boolean;
  onLoadMore?: () => void; // fetch the next page when the loaded works run out
};

// F-05.R16 (owner, 2026-12-27): a few rows of cards; while more exist, the last row fades into the page and
// «کارهای بیشتر» adds the next ones in place (no navigation), announced to screen readers.
export function ProductList({ works, rows = 12, fill, hasMoreRemote = false, loading = false, onLoadMore }: Props) {
  const [visible, setVisible] = useState(rows);
  const [added, setAdded] = useState(0);
  const more = visible < works.length || hasMoreRemote;
  const showMore = () => {
    if (visible >= works.length) onLoadMore?.();
    setAdded(Math.min(rows, Math.max(0, works.length - visible)) || rows);
    setVisible(visible + rows);
  };
  return (
    <div className={`${styles.list} ${more ? styles.more : ""}`}>
      <ResultsGrid works={works.slice(0, visible)} fill={fill} />
      {more && <Button variant="outline" className={styles.button} onClick={showMore} disabled={loading}>{copy.common.loadMore}</Button>}
      <p className="visually-hidden" aria-live="polite">{added ? copy.common.shownMore(toPersianDigits(added)) : ""}</p>
    </div>
  );
}
