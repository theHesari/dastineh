// Search normalisation (F-04): Arabic ي/ك → Persian ی/ک, drop ZWNJ, tatweel and diacritics, collapse spaces.
export const normalizeFa = (s: string) =>
  s
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[‌ـً-ٰٟ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
