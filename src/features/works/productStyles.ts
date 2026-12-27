// DESIGN-SYSTEM §3–§6 product page, shared by the page and its loading skeleton: breadcrumb (32 under the header) → 24 →
// photo on 7 columns │ details on 5. Below 900px the photo sits above the details. Both columns are sticky on wide
// screens: the taller one fills the row and simply scrolls, the shorter one stays in view.
export const product = {
  work: "grid gap-8 pt-6 text-start md:grid-cols-12 md:items-start md:gap-x-(--gutter)",
  gallery: "min-w-0 md:sticky md:top-8 md:col-span-7",
  // §4: the 4:5 cream frame, square corners, nothing written on the photo.
  frame: "relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-none bg-cream text-stone [&>svg_*]:[vector-effect:non-scaling-stroke]",
  info: "grid min-w-0 content-start justify-items-start gap-6 *:max-w-full md:sticky md:top-8 md:[grid-column:8/span_5]",
};
