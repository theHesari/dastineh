// Filter chips (DESIGN-SYSTEM §6): 40px, 1px dust, 8px corners, small; selected = ink fill, paper text and a check
// (never the accent, never colour alone). Start-aligned like everything else (§3). Shared by ChipGroup and LinkChips.
export const chipStyles = {
  group: "grid justify-items-start gap-2",
  label: "text-caption leading-[1.6] text-stone",
  chips: "flex flex-wrap justify-start gap-2",
  chip: [
    "inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-control border border-dust bg-paper px-4 whitespace-nowrap",
    "font-sans text-small leading-[1.7] font-normal text-ink no-underline transition-colors duration-200 hover:border-ink",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
    "aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper",
    "aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-paper",
  ].join(" "),
  // On a sand surface the chip's outline darkens to stone so it still reads.
  sand: "border-stone",
};
