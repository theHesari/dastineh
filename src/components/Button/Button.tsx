import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "outline" | "text" | "artist" | "artistOutline";

// badge: rendered after the label (not inside it), e.g. the cart count.
type Common = { variant?: ButtonVariant; block?: boolean; icon?: IconName; prefetch?: boolean; badge?: ReactNode; children: ReactNode };
type Props = Common &
  (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

export function Button({ variant = "primary", block, icon, prefetch, badge, children, className, ...rest }: Props) {
  const cls = [styles.btn, styles[variant], block && styles.block, className].filter(Boolean).join(" ");
  const inner = (
    <>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
      {badge}
    </>
  );
  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return <Link className={cls} data-variant={variant} href={href} prefetch={prefetch} {...anchor}>{inner}</Link>;
  }
  return <button type="button" className={cls} data-variant={variant} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>;
}
