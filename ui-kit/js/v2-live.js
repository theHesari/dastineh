/* Live choices for the owner: the buyer colour («رنگ», html[data-tone]) and the button style («دکمه», html[data-btn]).
   Values mirror css/v2-base.css; contrast is computed here (WCAG 2), so the sheet never shows a number by hand. */
(function () {
  const root = document.documentElement;
  const WHITE = "#FFFFFF", INDIGO = "#2B3A67";

  // Three buyer colours to replace the seal red (it read as an error). Each passes 4.5:1 both ways with white.
  const TONES = {
    turq: { hex: "#0B6870", dark: "#08525A", tint: "#E2F0F0",
      note: "فیروزه‌ای، رنگ لعاب کاشی و سفال ایرانی؛ آبی‌تر از سبزِ پیام موفقیت و روشن‌تر از نیلیِ سمت هنرمند." },
    clay: { hex: "#7A563F", dark: "#5C3F2E", tint: "#F3ECE6",
      note: "گِلی، رنگ خاک و سفال پخته؛ قهوه‌ای آرام، نه نارنجی و نه قرمز، و متمایز از زردِ هشدار." },
    ink: { hex: "#1F1A17", dark: "#3A332E", tint: "#F1EFED",
      note: "به رنگ مرکب: دکمه‌ها و مُهر لوگو هم‌رنگ متن‌اند؛ سمت خریدار تک‌رنگ می‌ماند و فقط عکس‌ها رنگی‌اند." },
  };

  const BTN = {
    sharp: "گوشه‌های تیز و بلندی ۴۸ پیکسل؛ دکمه‌ی اصلی توپُر، دکمه‌ی دوم با قاب ۱ پیکسلی. در هر صفحه فقط یک دکمه‌ی اصلی هست.",
    frame: "گوشه‌های تیز؛ دکمه‌ی اصلی فقط قابی ۱٫۵ پیکسلی دارد و وقتی نشانگر روی آن برود یا فوکوس بگیرد، پُر می‌شود. دکمه‌ی دوم قاب ۱ پیکسلی به رنگ مرکب دارد.",
    line: "دکمه‌ی اصلی توپُر با پیکان و گوشه‌های ۴ پیکسلی؛ دکمه‌ی دوم و دکمه‌ی متنی بی‌قاب‌اند: پیوندی زیرخط‌دار همراه با پیکان. دکمه‌ای که آیکون خودش را دارد، پیکان نمی‌گیرد.",
  };

  const lum = (hex) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a, b = WHITE) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const f1 = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
  // Rounded down, so a shown 4.5 is never really 4.49.
  const r = (a, b) => `${f1.format(Math.floor(ratio(a, b) * 10) / 10)} به ۱`;

  const tone = () => TONES[root.dataset.tone] || TONES.turq;
  const btn = () => (BTN[root.dataset.btn] ? root.dataset.btn : "sharp");

  const text = {
    toneCode: () => `buy ${tone().hex}\nhover ${tone().dark}\ntint ${tone().tint}`, // one per line, like the other rows
    toneContrast: () => `با سفید ${r(tone().hex)} · با نشانگر روی آن ${r(tone().dark)}`,
    toneNote: () => tone().note,
    btnRule: () => BTN[btn()],
    btnContrast: () => (btn() === "frame"
      ? `تضاد رنگ قاب و نوشته با سفید ${r(tone().hex)} است؛ پس از پُر شدن، نوشته‌ی سفید هم همین نسبت را دارد. سمت هنرمند ${r(INDIGO)}.`
      : `تضاد نوشته‌ی سفید با دکمه‌ی اصلی ${r(tone().hex)}؛ سمت هنرمند ${r(INDIGO)}.`),
  };

  const live = (key, tag = "span", attrs = "") => `<${tag} data-live="${key}" ${attrs}>${text[key]()}</${tag}>`;
  const refresh = () => document.querySelectorAll("[data-live]").forEach((el) => { el.textContent = text[el.dataset.live](); });

  window.DS.v2live = { TONES, BTN, ratio, r, live, refresh };
})();
