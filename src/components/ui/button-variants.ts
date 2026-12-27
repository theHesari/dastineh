import { cva, type VariantProps } from "class-variance-authority";

// DESIGN-SYSTEM §6 buttons. 48px, 6px corners, body 600, padding 0 32, min 160 (wide), full width on phones (primary).
// primary = the side's accent (turquoise; indigo inside .side-artist); artist = indigo anywhere; secondary = dust outline;
// text = ink with an icon, underline on hover. Focus: 2px ink ring, 2px offset. Disabled: 40% opacity.
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border border-transparent whitespace-nowrap",
    "rounded-button font-sans text-body leading-[1.5] font-semibold no-underline transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40",
    "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "border-primary bg-primary text-primary-foreground hover:border-primary-dark hover:bg-primary-dark disabled:hover:bg-primary",
        artist: "border-indigo bg-indigo text-paper hover:border-indigo-dark hover:bg-indigo-dark disabled:hover:bg-indigo",
        secondary: "border-dust bg-paper text-ink hover:border-ink disabled:hover:border-dust",
        text: "bg-transparent text-ink underline-offset-[6px] hover:underline disabled:hover:no-underline",
      },
      size: {
        default: "min-h-12",
        icon: "size-12 p-0", // icon-only (close, arrows): still a 48px target
      },
    },
    compoundVariants: [
      { variant: ["primary", "artist", "secondary"], size: "default", className: "px-8 sm:min-w-40" },
      { variant: ["primary", "artist"], size: "default", className: "max-sm:w-full" },
      { variant: "text", size: "default", className: "px-2" },
    ],
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
