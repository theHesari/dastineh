"use client";

import { Label as LabelPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Label above the field in small 600 (DESIGN-SYSTEM §6).
function Label({ className, ...props }: ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-small font-semibold text-ink select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-40 group-data-[disabled=true]:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
