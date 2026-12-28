import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Loading stand-in: the cream of the photo frame, square (§4–5). The pulse stops under reduced motion (globals.css).
function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="skeleton" aria-hidden className={cn("animate-pulse rounded-none bg-cream", className)} {...props} />;
}

export { Skeleton };
