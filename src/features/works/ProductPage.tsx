import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type ComponentType, type ReactNode } from "react";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { Icon, toIconName } from "@/components/Icon/Icon";
import { VerifiedBadge } from "@/components/VerifiedBadge/VerifiedBadge";
import { copy } from "@/copy";
import { homeCrumb } from "@/features/shop/crumbs";
import { formatToman } from "@/lib/money";
import { searchHref } from "@/lib/searchHref";
import type { WorkDetail } from "@/types/listing";
import { ProductMaker } from "./ProductMaker";
import { product } from "./productStyles";

type Props = {
  work: WorkDetail; addToCart?: ReactNode; report?: ReactNode; owner?: ReactNode; // owner: the artist's own «ویرایش» (F-12.R24)
  cardPhoto?: ComponentType<{ id: string }>; // the card's photo under the large one while it loads (F-06.R16)
};

// F-06, DESIGN-SYSTEM §6: breadcrumb → photo on 7 columns │ details on 5. Both columns are sticky on wide screens, so
// the shorter one stays still while the other scrolls. One primary (add to cart); empty facts are left out (F-06.R11).
export function ProductPage({ work, addToCart, report, owner, cardPhoto: CardPhoto }: Props) {
  const w = copy.common.work;
  const facts = [
    [w.category, work.category.name],
    [w.materials, work.materials],
    [w.dimensions, work.dimensions],
    [w.occasions, work.occasions.map((o) => o.name).join(copy.common.listSeparator) || null],
  ].filter((f): f is [string, string] => Boolean(f[1]));
  const artistHref = `/artists/${work.artist.id}`;
  return (
    <div className="container">
      <Breadcrumb items={[homeCrumb, { label: work.category.name, href: searchHref({}, { category: work.category.slug }) }, { label: work.title }]} />
      <article className={product.work}>
        <div className={product.gallery} data-part="gallery">
          <div className={product.frame}>
            {work.image ? (
              <ViewTransition name={`work-${work.id}`} share="morph" default="none">
                <span className="absolute inset-0 [&>img]:absolute [&>img]:inset-0 [&>img]:size-full [&>img]:object-cover">{CardPhoto && <CardPhoto id={work.id} />}<Image src={work.image.src} alt={work.image.alt} fill priority sizes="(min-width: 1264px) 684px, (min-width: 900px) 56vw, 100vw" /></span>
              </ViewTransition>
            ) : <Icon name={toIconName(work.placeholderIcon)} size={120} />}
          </div>
        </div>
        <div className={product.info} data-part="details">
          <div className="grid justify-items-start gap-2">
            <Link className="text-caption leading-[1.6] text-stone no-underline hover:text-ink hover:underline hover:underline-offset-4" href={artistHref}>
              <bdi>{work.artist.name}</bdi>{work.artist.city && <>{copy.common.metaSeparator}<bdi>{work.artist.city}</bdi></>}
            </Link>
            <h1 className="text-title leading-[1.3] wrap-anywhere">{work.title}</h1>
            <p className="text-lead leading-[1.6] font-semibold tabular-nums"><bdi>{formatToman(work.price)}</bdi><small className="ms-1 text-caption font-normal text-stone">{copy.common.toman}</small></p>
          </div>
          {addToCart}
          {owner}
          {work.description && <p className="text-body leading-[1.8]">{work.description}</p>}
          {/* Facts: label │ value rows between sand hairlines. */}
          <dl className="m-0 grid w-full border-t border-sand">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 border-b border-sand py-4 text-small leading-[1.7]"><dt className="text-stone">{k}</dt><dd className="m-0 wrap-anywhere">{v}</dd></div>)}
          </dl>
          {work.artist.verified && <VerifiedBadge />}
          <ProductMaker artist={work.artist} bio={work.artistBio} href={artistHref} />
          {report}
        </div>
      </article>
    </div>
  );
}
