// F-11.R14, F-07: the artist's story — asked once before the first work, read by buyers.
export const about = {
  title: "از هنرتان بگویید",
  sub: "خریدارها این را در صفحه‌ی شما می‌خوانند. بعداً هم می‌توانید تغییرش دهید.",
  craft: "هنر شما",
  craftPh: "مثلاً سفالگری",
  city: "شهر",
  bio: "داستان کارتان",
  bioHint: "چه می‌سازید، با چه موادی و چطور؟ از کجا یاد گرفتید؟ تا ۱٬۲۰۰ حرف.",
  continue: "ذخیره و ادامه",
  save: "ذخیره‌ی معرفی",
  saved: "معرفی‌تان ذخیره شد.",
  errors: {
    craft: { required: "هنرتان را بنویسید؛ مثلاً سفالگری.", long: "کوتاه‌تر بنویسید؛ تا ۴۰ حرف." },
    city: { required: "شهرتان را بنویسید.", long: "نام شهر را کوتاه‌تر بنویسید." },
    bio: { required: "چند جمله درباره‌ی کارتان بنویسید.", long: "داستانتان از ۱٬۲۰۰ حرف بیشتر است؛ کمی کوتاهش کنید." },
  },
  dashTitle: "معرفی شما",
  edit: "ویرایش معرفی",
  heading: (name: string) => `درباره‌ی ${name}`,
  // F-07 (owner, 2026-12-27): the artist page's margin sections.
  profile: { story: (name: string) => `داستان ${name}`, storySub: "به قلم خودش.", worksSub: "هر کدام ساخته‌ی دست خودش." },
  readMore: (name: string) => `بیشتر درباره‌ی ${name}`,
} as const;
