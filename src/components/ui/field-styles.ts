// Shared look of text fields (DESIGN-SYSTEM §6 Field): 48px, 1px dust, 8px corners; focus = 2px ink border
// (the 1px border plus a 1px inset ring, as controls.css does for plain fields); error = the same in the error colour.
export const fieldBox = [
  "w-full min-w-0 rounded-control border border-input bg-paper px-4 font-sans text-body text-ink transition-colors duration-200",
  "outline-none placeholder:text-stone",
  "focus-visible:border-ring focus-visible:shadow-[inset_0_0_0_1px_var(--ring)]",
  "aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_1px_var(--error)]",
  "disabled:cursor-not-allowed disabled:opacity-40",
].join(" ");
