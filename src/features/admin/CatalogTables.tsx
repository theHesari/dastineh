"use client";
import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import type { ArtistRow, WorkRow } from "@/api/adminLists";
import { Button } from "@/components/Button/Button";
import type { SortedFeatures } from "@/components/DataTable/features";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { publicUrl } from "@/lib/publicUrl";
import { toggleWork } from "./actions";
import { SearchTable } from "./SearchTable";
import styles from "./admin.module.css";

const A = copy.admin.artists, W = copy.admin.works;
const ac = createColumnHelper<SortedFeatures, ArtistRow>();
const artistColumns = ac.columns([
  ac.accessor("name", { header: A.cols.name, cell: ({ row }) => <Link href={publicUrl(`/artists/${row.original.id}`)} target="_blank">{row.original.name}</Link> }),
  ac.accessor("craft", { header: A.cols.craft, cell: ({ row }) => row.original.craft ?? "—" }),
  ac.accessor("city", { header: A.cols.city, cell: ({ row }) => row.original.city ?? "—" }),
  ac.accessor("verified", { header: A.cols.verified, cell: ({ row }) => (row.original.verified ? <span className={styles.pill} data-tone="seal"><Icon name="verified" size={14} /> {copy.verification.status.approved}</span> : "—") }),
  ac.accessor("plan", { header: A.cols.plan, cell: ({ row }) => A.plan[row.original.plan] }),
  ac.accessor("works", { header: A.cols.works, cell: ({ row }) => toPersianDigits(row.original.works) }),
  ac.accessor("sold", { header: A.cols.sold, cell: ({ row }) => <bdi>{formatToman(row.original.sold)}</bdi> }),
]);

const wc = createColumnHelper<SortedFeatures, WorkRow>();
const act = (id: string, what: string, label: string, title: string) => (
  <form action={toggleWork}><input type="hidden" name="id" value={id} /><input type="hidden" name="what" value={what} />
    <Button type="submit" variant="text">{label}<span className="visually-hidden"> — {title}</span></Button></form>
);
const workColumns = wc.columns([
  wc.accessor("title", { header: W.cols.title, cell: ({ row }) => (
    // eslint-disable-next-line @next/next/no-img-element -- 40px thumbnails of already-optimised sample/upload images
    <span className={styles.work}>{row.original.image && <img src={row.original.image} alt="" />}<Link href={publicUrl(`/works/${row.original.id}`)} target="_blank">{row.original.title}</Link></span>
  ) }),
  wc.accessor("artist", { header: W.cols.artist }),
  wc.accessor("price", { header: W.cols.price, cell: ({ row }) => <bdi>{formatToman(row.original.price)}</bdi> }),
  wc.accessor("stock", { header: W.cols.stock, cell: ({ row }) => toPersianDigits(row.original.stock) }),
  wc.display({ id: "status", header: W.cols.status, cell: ({ row }) => {
    const r = row.original;
    return <span className={styles.pill} data-tone={r.hidden ? "off" : r.featured ? "seal" : undefined}>{r.hidden ? W.status.hidden : r.featured ? W.status.featured : W.status.public}</span>;
  } }),
  wc.display({ id: "actions", header: copy.team.columns.actions, cell: ({ row }) => {
    const r = row.original;
    return <div className={styles.rowActions}>{!r.hidden && act(r.id, r.featured ? "unfeature" : "feature", r.featured ? W.unfeature : W.feature, r.title)}{act(r.id, r.hidden ? "show" : "hide", r.hidden ? W.show : W.hide, r.title)}</div>;
  } }),
]);

// F-21.R9: every artist and every work, searchable; works can be featured, hidden or shown again from here.
export function ArtistsTable({ artists }: { artists: ArtistRow[] }) {
  return <SearchTable id="q-artists" data={artists} columns={artistColumns} caption={copy.admin.nav.artists} text={(r) => `${r.name} ${r.craft ?? ""} ${r.city ?? ""}`} />;
}
export function WorksTable({ works }: { works: WorkRow[] }) {
  return <SearchTable id="q-works" data={works} columns={workColumns} caption={copy.admin.nav.works} text={(r) => `${r.title} ${r.artist}`} />;
}
