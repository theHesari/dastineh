// Admin work area (kit «مدیریت», ink only): the class lists the admin screens share, on the theme tokens.
const small = "text-(length:--text-small)";
const focus = "focus-visible:outline-2 focus-visible:outline-ink";

export const ui = {
  head: "flex flex-wrap items-center justify-between gap-4",
  // Period switch: one outlined control, the chosen period filled with ink.
  seg: "inline-flex overflow-hidden rounded-control border border-dust",
  segLink: [
    `flex min-h-10 items-center px-4 ${small} text-ink no-underline not-first:border-s not-first:border-dust`,
    `aria-[current=true]:bg-ink aria-[current=true]:text-paper ${focus} focus-visible:-outline-offset-2`,
  ].join(" "),
  split: "grid gap-16 min-[1100px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
  todo: "m-0 grid list-none p-0",
  todoItem: "grid min-h-14 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-sand data-zero:text-stone",
  todoCount: "text-(length:--text-h3) tabular-nums",
  todoLink: `inline-flex min-h-11 items-center gap-1 ${small} font-semibold text-ink no-underline underline-offset-[6px] hover:underline`,
  // Plain tables: small text, 16px cells over a sand line, headers stone 600.
  table: [
    `w-full border-collapse ${small}`,
    "[&_td]:border-b [&_td]:border-sand [&_td]:p-4 [&_td]:align-middle",
    "[&_th]:border-b [&_th]:border-sand [&_th]:p-4 [&_th]:text-start [&_th]:font-semibold [&_th]:whitespace-nowrap [&_th]:text-stone",
  ].join(" "),
  // Long tables scroll inside 70% of the window with the header row in view.
  scroll: [
    "relative max-h-[70vh] overflow-auto",
    "[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-1 [&_thead_th]:bg-paper [&_thead_th]:shadow-[inset_0_-1px_0_var(--color-sand)]",
  ].join(" "),
  muted: "whitespace-nowrap text-stone",
  rowActions: "flex flex-nowrap items-center gap-1",
  work: "flex items-center gap-4 [&_img]:size-10 [&_img]:flex-none [&_img]:rounded-control [&_img]:object-cover",
  back: `inline-flex min-h-11 items-center gap-1 ${small} text-stone no-underline hover:text-ink`,
  facts: [
    "m-0 grid gap-2 [&>div]:grid [&>div]:grid-cols-[9rem_minmax(0,1fr)] [&>div]:gap-4 [&>div]:border-b [&>div]:border-sand [&>div]:py-2",
    `[&_dt]:text-(length:--text-small) [&_dt]:text-stone [&_dd]:m-0`,
  ].join(" "),
  timeline: [
    "m-0 grid list-none gap-2 p-0",
    `[&>li]:grid [&>li]:grid-cols-[9rem_minmax(0,1fr)_auto] [&>li]:gap-4 [&>li]:border-b [&>li]:border-sand [&>li]:py-2 [&>li]:text-(length:--text-small)`,
    "[&>li>span:last-child]:text-stone",
  ].join(" "),
  link: `inline-flex min-h-11 items-center ${small} font-semibold text-ink`,
  inlineForm: "flex max-w-[560px] flex-wrap items-end gap-4 [&>div]:min-w-[220px] [&>div]:flex-1",
  // View chips (open / closed, log kinds): links, the current one filled with ink.
  chips: "flex flex-wrap gap-2",
  chip: [
    `inline-flex min-h-10 items-center rounded-full border border-dust px-4 ${small} text-ink no-underline`,
    `aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-paper ${focus} focus-visible:outline-offset-2`,
  ].join(" "),
};
