// The account's forms: one column of at most 560px, labels above, 24px between fields; the primary fits its label at the
// start (full width on phones, Button).
export const formBox = "grid w-full max-w-140 gap-6 [&>button]:justify-self-start";
// Fields keep the 1.6 line of components/Field (ui/input's text-body would set 1.8); a textarea also keeps its rows
// (ui/textarea grows with its content by default).
export const fieldLine = "leading-[1.6]";
export const fixedRows = "field-sizing-fixed min-h-0 leading-[1.6]";
