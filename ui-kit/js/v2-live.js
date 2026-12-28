/* Computed captions for the rules sheet: the buyer colour's codes and contrast, and the button rule.
   The colour and button choices were made on 2026-12-27 (turquoise, solid 6px buttons); values mirror css/tokens.css,
   and contrast is computed here (WCAG 2), so the sheet never shows a number by hand. */
(function () {
  const WHITE = "#FFFFFF", INDIGO = "#2B3A67";
  const TONE = { hex: "#0B6870", dark: "#08525A", tint: "#E2F0F0",
    note: "فیروزه‌ای، رنگ لعاب کاشی و سفال ایرانی؛ آبی‌تر از سبزِ پیام موفقیت و روشن‌تر از نیلیِ سمت هنرمند." };

  const lum = (hex) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a, b = WHITE) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const f1 = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
  // Rounded down, so a shown 4.5 is never really 4.49.
  const r = (a, b) => `${f1.format(Math.floor(ratio(a, b) * 10) / 10)} به ۱`;

  const text = {
    toneCode: () => `seal ${TONE.hex}\nhover ${TONE.dark}\ntint ${TONE.tint}`,
    toneContrast: () => `با سفید ${r(TONE.hex)} · با نشانگر روی آن ${r(TONE.dark)}`,
    toneNote: () => TONE.note,
    btnRule: () => "بلندی ۴۸ پیکسل و گوشه‌های ۶ پیکسلی؛ پهنای دکمه به اندازه‌ی نوشته‌اش است، دست‌کم ۱۶۰ پیکسل، و روی موبایل تمام‌عرض می‌شود. دکمه‌ی اصلی توپُر است و دکمه‌ی دوم قابی ۱ پیکسلی دارد که با رفتن نشانگر روی آن به رنگ مرکب درمی‌آید. دکمه‌ی متنی با نشانگر زیرخط می‌گیرد. در هر صفحه فقط یک دکمه‌ی اصلی هست.",
    btnContrast: () => `تضاد نوشته‌ی سفید با دکمه‌ی اصلی ${r(TONE.hex)}؛ سمت هنرمند ${r(INDIGO)}.`,
  };

  const live = (key, tag = "span", attrs = "") => `<${tag} data-live="${key}" ${attrs}>${text[key]()}</${tag}>`;

  window.DS.v2live = { TONE, ratio, r, live };
})();
