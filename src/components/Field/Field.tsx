import { cloneElement, type ReactElement } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";

type Props = { id: string; label: string; hint?: string; error?: string | null; optional?: string; children: ReactElement };

// DESIGN-SYSTEM §6: label above (small 600), 48px box, 1px dust, 8px corners; focus = 2px ink (controls.css).
// field-control (tokens/tailwind.css): the control inside, at zero extra specificity.
const box = [
  "field-control:min-h-12 field-control:w-full field-control:rounded-control field-control:border field-control:border-dust",
  "field-control:bg-paper field-control:px-4 field-control:py-2 field-control:font-sans field-control:text-body field-control:leading-[1.6]",
  "field-control:font-normal field-control:text-ink [&_:where(input,select,textarea)]:placeholder:text-stone",
].join(" ");
const invalid = "[&_:where(input,select,textarea)]:border-error [&_:where(input,select,textarea)]:shadow-[inset_0_0_0_1px_var(--error)]";
const quiet = "text-caption leading-[1.6] font-normal text-stone";

// Wraps one control: label, hint and error, with the aria wiring injected into the control.
export function Field({ id, label, hint, error, optional, children }: Props) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("grid min-w-0 gap-2 text-start", box, error && invalid)}>
      <label htmlFor={id} className="text-small leading-[1.7] font-semibold">
        {label} {optional && <span className={quiet}>{optional}</span>}
      </label>
      {cloneElement(children as ReactElement<Record<string, unknown>>, { "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && <span id={`${id}-hint`} className={quiet}>{hint}</span>}
      {error && (
        <span id={`${id}-error`} className="flex items-center gap-1 text-caption leading-[1.6] text-error" role="alert">
          <Icon name="error" size={16} />
          {error}
        </span>
      )}
    </div>
  );
}
