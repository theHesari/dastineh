import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Button.module.css";

// primary: the side's accent (artist: indigo); secondary: dust outline; text: ink. outline, artistOutline and the ghosts
// are older names, drawn as secondary and text buttons (DESIGN-SYSTEM §6).
export type ButtonVariant = "primary" | "secondary" | "outline" | "text" | "artist" | "artistOutline" | "ghost" | "ghostArtist";

// badge: rendered after the label (not inside it), e.g. the cart count.
type Common = { variant?: ButtonVariant; block?: boolean; icon?: IconName; prefetch?: boolean; badge?: ReactNode; children: ReactNode };
type Props = Common &
  (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

export function Button({ variant = "primary", block, icon, prefetch, badge, children, className, ...rest }: Props) {
  const cls = [styles.btn, styles[variant], block && styles.block, className].filter(Boolean).join(" ");
  // Ghost buttons put the icon after the label (it turns on hover); an arrow always follows the label (reading order).
  const ghost = variant === "ghost" || variant === "ghostArtist" || icon === "arrow";
  const inner = (
    <>
      {icon && !ghost && <Icon name={icon} />}
      <span>{children}</span>
      {badge}
      {icon && ghost && <Icon name={icon} />}
    </>
  );
  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return <Link className={cls} data-variant={variant} href={href} prefetch={prefetch} {...anchor}>{inner}</Link>;
  }
  return <button type="button" className={cls} data-variant={variant} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>;
}
