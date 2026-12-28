"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Off: dust track; on: ink track (a setting, not the accent). The thumb travels toward the inline end, so it moves
// left in RTL (translate is physical, hence the rtl: flip).
function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200",
        "outline-none after:absolute after:-inset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "data-unchecked:bg-dust data-checked:bg-ink disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-5 rounded-full bg-paper transition-transform duration-200 data-checked:translate-x-5 rtl:data-checked:-translate-x-5"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
