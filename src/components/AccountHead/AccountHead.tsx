import Image from "next/image";
import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";

type Props = { name: string; photoUrl?: string; meta?: string; badge?: ReactNode; actions?: ReactNode };

// Phones: the primary takes the full row; the link to your page and «خروج» share the next one, at its two ends.
const actionsRow = [
  "flex flex-wrap items-center gap-4",
  "max-sm:justify-items-start max-sm:[&:has(>:nth-child(2))]:grid max-sm:[&:has(>:nth-child(2))]:w-full",
  "max-sm:[&:has(>:nth-child(2))]:grid-cols-[minmax(0,1fr)_auto]",
  "max-sm:[&>:first-child]:col-span-full max-sm:[&>:first-child]:w-full max-sm:[&>:last-child:not(:first-child)]:justify-self-end",
].join(" ");

// F-12.R20 (owner's pick 2026-12-27, kit «حساب من» الف): who you are on one side — photo, name, craft · city, badge —
// and your actions on the other; a thin rule under it. Buyers get the person icon and only «خروج».
export function AccountHead({ name, photoUrl, meta, badge, actions }: Props) {
  return (
    <header className="container flex flex-wrap items-center justify-between gap-6 pt-(--page-top) pb-8 after:mt-2 after:basis-full after:border-b after:border-sand after:content-['']">
      <div className="flex min-w-0 items-center gap-4">
        {photoUrl ? (
          <Image className="size-18 flex-none rounded-none object-cover" src={photoUrl} alt="" width={72} height={72} />
        ) : (
          <span className="grid size-18 flex-none place-items-center rounded-none bg-cream text-stone"><Icon name="user" size={32} /></span>
        )}
        <div className="grid min-w-0 justify-items-start gap-1">
          <h1 className="wrap-anywhere">{name}</h1>
          {meta && <span className="text-(length:--text-small) text-stone"><bdi>{meta}</bdi></span>}
          {badge}
        </div>
      </div>
      {actions && <div className={actionsRow}>{actions}</div>}
    </header>
  );
}
