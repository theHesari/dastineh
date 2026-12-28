import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

// Form layout for plain <form action={serverAction}> forms (no client form library): label above in small 600,
// 8px to the control, helper in caption stone, the error in caption error under it (role="alert"); 24px between fields.
// Mark a field invalid with data-invalid on <Field> and aria-invalid on its control.
function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
  return <fieldset data-slot="field-set" className={cn("m-0 flex min-w-0 flex-col gap-4 border-0 p-0", className)} {...props} />;
}

function FieldLegend({ className, ...props }: ComponentProps<"legend">) {
  return <legend data-slot="field-legend" className={cn("mb-2 p-0 text-small font-semibold text-ink", className)} {...props} />;
}

function FieldGroup({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="field-group" className={cn("flex w-full flex-col gap-6", className)} {...props} />;
}

// horizontal: a checkbox, radio or switch beside its label (the control first, at the inline start).
function Field({ className, orientation = "vertical", ...props }: ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" }) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(
        "group/field flex w-full gap-2 data-[disabled=true]:opacity-40",
        orientation === "vertical" ? "flex-col" : "flex-row items-start gap-4 [&>[data-slot=field-label]]:font-normal",
        className,
      )}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("flex flex-1 flex-col gap-1", className)} {...props} />;
}

function FieldLabel({ className, ...props }: ComponentProps<typeof Label>) {
  return <Label data-slot="field-label" className={cn("w-fit", className)} {...props} />;
}

function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("text-caption text-stone", className)} {...props} />;
}

function FieldError({ className, children, ...props }: ComponentProps<"p">) {
  if (!children) return null;
  return <p role="alert" data-slot="field-error" className={cn("text-caption text-error", className)} {...props}>{children}</p>;
}

export { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet };
