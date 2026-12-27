/* Kit data: palette, verified contrast pairs and sample listings (the type and space scales live in the rules sheet).
   Ratios are measured (WCAG 2.x) and mirror BRAND-SPEC §5. Sample people are fictional. */
(function () {
  window.DS = window.DS || {};
  window.DS.data = {
    swatches: [
      { token: "paper", fa: "کاغذ", hex: "#FFFFFF", role: "پس‌زمینه‌ی اصلی", text: "ink" },
      { token: "cream", fa: "کرم", hex: "#FAF6F0", role: "قاب عکس، حالت بی‌عکس و یک نوار در هر صفحه", text: "ink" },
      { token: "sand", fa: "کاهگل", hex: "#EDE3D6", role: "خط نازک میان ردیف‌ها و گروه‌ها", text: "ink" },
      { token: "ink", fa: "مرکب", hex: "#1F1A17", role: "متن و عنوان", text: "paper" },
      { token: "stone", fa: "سنگ", hex: "#6B625A", role: "متن فرعی", text: "paper" },
      { token: "dust", fa: "خاک", hex: "#8C837A", role: "فقط خط و حاشیه", text: "paper", warn: true },
      { token: "seal", fa: "مُهر", hex: "#0B6870", role: "لوگو و اقدام اصلی خریدار", text: "paper" },
      { token: "seal-dark", fa: "مُهر تیره", hex: "#08525A", role: "حالت هاور و فشردن", text: "paper" },
      { token: "seal-tint", fa: "مُهر روشن", hex: "#E2F0F0", role: "زمینه‌ی کم‌رنگِ مُهر", text: "seal" },
      { token: "indigo", fa: "نیل", hex: "#2B3A67", role: "اقدام اصلی هنرمند", text: "paper" },
      { token: "indigo-dark", fa: "نیل تیره", hex: "#1F2B4F", role: "حالت هاور و فشردن", text: "paper" },
      { token: "indigo-tint", fa: "نیل روشن", hex: "#E8EBF3", role: "زمینه‌ی سمت هنرمند", text: "indigo" },
      { token: "clay", fa: "گِل", hex: "#B8875F", role: "فقط در تصویرها، کنار فیروزه‌ای، نیل و کرم", text: "ink" },
      { token: "error", fa: "انار", hex: "#9B2C5A", role: "خطا — جدا از رنگ‌های دو سمت", text: "paper" },
    ],
    pairs: [
      { fg: "ink", bg: "paper", ratio: "17.2", use: "ok" },
      { fg: "stone", bg: "paper", ratio: "6.0", use: "ok" },
      { fg: "stone", bg: "cream", ratio: "5.5", use: "ok" },
      { fg: "seal", bg: "paper", ratio: "6.5", use: "ok" },
      { fg: "paper", bg: "seal", ratio: "6.5", use: "ok" },
      { fg: "paper", bg: "indigo", ratio: "11.0", use: "ok" },
      { fg: "indigo", bg: "indigo-tint", ratio: "9.3", use: "ok" },
      { fg: "seal", bg: "seal-tint", ratio: "5.5", use: "ok" },
      { fg: "error", bg: "error-bg", ratio: "6.1", use: "ok" },
      { fg: "dust", bg: "paper", ratio: "3.7", use: "limited" },
      { fg: "ink", bg: "seal", ratio: "2.6", use: "no" },
      { fg: "ink", bg: "indigo", ratio: "1.6", use: "no" },
    ],
    verdicts: { ok: "مجاز برای همه‌ی متن‌ها", limited: "فقط حاشیه، نه متن", no: "ممنوع" },
    // Same sample works as the app's seed (src/db/sample), photos from Unsplash (public/samples/CREDITS.md).
    products: [
      { title: "کاسه‌ی سفالی لعاب‌دار", maker: "مریم احمدی", city: "لالجین", price: 480000, verified: true, img: "bowl-green" },
      { title: "گوشواره‌ی نقره‌ی دست‌ساز", maker: "سارا نوری", city: "اصفهان", price: 1250000, verified: true, img: "jewel-earrings-green" },
      { title: "رومیزی سوزن‌دوزی بلوچ", maker: "فاطمه ریگی", city: "زاهدان", price: 960000, verified: false, img: "textile-red" },
      { title: "جاشمعی ورشو", maker: "علی رضایی", city: "کاشان", price: 390000, verified: true, img: "candle-holder" },
      { title: "ظرف‌های ماهی با لعاب فیروزه‌ای", maker: "مریم احمدی", city: "لالجین", price: 720000, verified: true, img: "bowl-closeup" },
      { title: "گلدان کوچک فیروزه‌ای", maker: "کاوه یزدانی", city: "میبد", price: 340000, verified: false, img: "vase-green" },
      { title: "قوری مسی چکش‌خورده", maker: "علی رضایی", city: "کاشان", price: 1850000, verified: true, img: "copper-teapot" },
      { title: "گلیم دست‌باف قشقایی", maker: "نرگس بهرامی", city: "شیراز", price: 4800000, verified: true, img: "rug-asli" },
      { title: "پتوی قلاب‌بافی رنگی", maker: "مینا رحیمی", city: "همدان", price: 2900000, verified: false, img: "crochet-blanket" },
      { title: "کاسه‌ی چوبی خراطی", maker: "حمید صالحی", city: "آباده", price: 420000, verified: false, img: "wood-bowls" },
    ],
    // Verified makers with a workshop photo and a first sentence (landing heroes and the artist line).
    makers: {
      narges: { name: "نرگس بهرامی", craft: "گلیم‌باف", city: "شیراز", img: "artist-loom", line: "گلیم را روی دار افقی می‌بافم، با پشمی که خودم رنگ می‌کنم." },
      maryam: { name: "مریم احمدی", craft: "سفالگر", city: "لالجین", img: "artist-potter2", line: "پانزده سال است پشت چرخ سفالگری می‌نشینم." },
      ali: { name: "علی رضایی", craft: "مسگر", city: "کاشان", img: "artist-metal", line: "مسگری کار خانوادگی ماست و من نسل سوم این کارگاهم." },
      sara: { name: "سارا نوری", craft: "نقره‌کار", city: "اصفهان", img: "artist-jeweler-bench", line: "کارهای نقره‌ام را در کارگاه کوچکی نزدیک میدان نقش جهان می‌سازم." },
    },
    artist: { name: "مریم احمدی", craft: "سفالگر", city: "لالجین", photo: "artist-potter2", bio: "پانزده سال است پشت چرخ سفالگری می‌نشینم. خاک را از اطراف لالجین می‌آورم و لعاب فیروزه‌ای را خودم می‌سازم؛ برای همین هیچ دو کاسه‌ای مثل هم درنمی‌آید." },
  };
})();
