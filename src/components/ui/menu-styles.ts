// Menus, the select list and popovers share the open-list look of controls.css (::picker(select)): a paper panel,
// 1px dust border, 8px corners, the overlay shadow, 4px inside; rows 44px, hover cream, the chosen row on sand + 600
// (never the accent). Motion: a quick fade only.
export const menuPanel =
  "z-50 min-w-48 overflow-hidden rounded-control border border-dust bg-paper p-1 text-ink shadow-overlay outline-none " +
  "duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0";
export const menuRow =
  "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-control px-4 py-2 text-body outline-none select-none " +
  "focus:bg-cream data-highlighted:bg-cream data-disabled:pointer-events-none data-disabled:opacity-40 " +
  "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0";
// Rows with a check mark keep room for it at the inline end.
export const checkRow = `${menuRow} pe-16 data-checked:bg-sand data-checked:font-semibold data-[state=checked]:bg-sand data-[state=checked]:font-semibold`;
export const checkSlot = "pointer-events-none absolute end-4 flex size-5 items-center justify-center";
export const menuLabel = "px-4 py-2 text-caption text-stone";
export const menuRule = "-mx-1 my-1 h-px bg-sand";
