import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldBox } from "./field-styles";

function Input({ className, type, ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(fieldBox, "h-12 file:me-4 file:border-0 file:bg-transparent file:font-semibold file:text-ink", className)}
      {...props}
    />
  );
}

export { Input };
