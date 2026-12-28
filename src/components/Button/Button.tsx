import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Button as UiButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "../Icon/Icon";

// primary: the side's accent (artist: indigo); secondary: dust outline; text: ink. outline, artistOutline and the ghosts
// are older names, drawn as secondary and text buttons (DESIGN-SYSTEM §6). The look is ui/button's; data-variant keeps
// the name the page asked for.
export type ButtonVariant = "primary" | "secondary" | "outline" | "text" | "artist" | "artistOutline" | "ghost" | "ghostArtist";

const look = {
  primary: "primary", artist: "artist", secondary: "secondary", outline: "secondary", artistOutline: "secondary",
  text: "text", ghost: "text", ghostArtist: "text",
} as const;

// Ghost: the icon after the label turns a little on hover and keyboard focus.
const turn = "[&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-(--ease-out) hover:[&_svg]:rotate-45 focus-visible:[&_svg]:rotate-45";

// badge: rendered after the label (not inside it), e.g. the cart count.
type Common = { variant?: ButtonVariant; block?: boolean; icon?: IconName; prefetch?: boolean; badge?: ReactNode; children: ReactNode };
type Props = Common &
  (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

export function Button({ variant = "primary", block, icon, prefetch, badge, children, className, ...rest }: Props) {
  const ghost = variant === "ghost" || variant === "ghostArtist";
  const cls = cn(ghost && turn, block && "w-full", className);
  // Ghost buttons put the icon after the label; an arrow always follows the label (reading order).
  const after = ghost || icon === "arrow";
  const inner = (
    <>
      {icon && !after && <Icon name={icon} />}
      <span>{children}</span>
      {badge}
      {icon && after && <Icon name={icon} />}
    </>
  );
  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return (
      <UiButton asChild variant={look[variant]} className={cls} data-variant={variant}>
        <Link href={href} prefetch={prefetch} {...anchor}>{inner}</Link>
      </UiButton>
    );
  }
  return <UiButton variant={look[variant]} className={cls} data-variant={variant} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</UiButton>;
}
