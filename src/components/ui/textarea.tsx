import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldBox } from "./field-styles";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(fieldBox, "field-sizing-content min-h-32 py-2", className)} {...props} />;
}

export { Textarea };
