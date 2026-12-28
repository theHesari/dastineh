// Checkbox and radio: 20px, 1px dust; checked = ink fill, paper mark (a choice is never the accent; §6 chips).
export const choiceBox = [
  "peer relative flex size-5 shrink-0 cursor-pointer items-center justify-center border border-input bg-paper text-paper",
  "transition-colors duration-200 outline-none",
  "after:absolute after:-inset-3", // 44px+ touch target around the 20px box
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "data-checked:border-ink data-checked:bg-ink",
  "aria-invalid:border-error disabled:cursor-not-allowed disabled:opacity-40",
].join(" ");
