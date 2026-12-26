// Fictional sample artists (dev and test only). Photos are hands and workshops, never faces: the people
// in Unsplash photos are not these artists (public/samples/CREDITS.md).
export type SampleArtist = { id: string; name: string; craft: string; city: string; verified: boolean; photo: string | null; bio: string };

export const sampleArtists: SampleArtist[] = [
  { id: "maryam", name: "مریم احمدی", craft: "سفالگر", city: "لالجین", verified: true, photo: "artist-potter2",
    bio: "پانزده سال است پشت چرخ سفالگری می‌نشینم. خاک را از اطراف لالجین می‌آورم و لعاب فیروزه‌ای را خودم می‌سازم؛ برای همین هیچ دو کاسه‌ای مثل هم درنمی‌آید.\n\nبیشتر ظرف‌هایم را برای استفاده‌ی هر روز می‌سازم، نه فقط برای طاقچه." },
  { id: "sara", name: "سارا نوری", craft: "نقره‌کار", city: "اصفهان", verified: true, photo: "artist-jeweler-bench",
    bio: "کارهای نقره‌ام را در کارگاه کوچکی نزدیک میدان نقش جهان می‌سازم و فیروزه‌اش را از نیشابور می‌گیرم. هر گوشواره را از ورق نقره می‌برم، لحیم می‌کنم و با دست پرداخت می‌کنم." },
  { id: "fatemeh", name: "فاطمه ریگی", craft: "سوزن‌دوز", city: "زاهدان", verified: false, photo: "artist-sewing2",
    bio: "سوزن‌دوزی بلوچ را از مادربزرگم یاد گرفتم. نقش‌ها را از حفظ می‌دوزم؛ برای یک رومیزی گاهی دو ماه وقت می‌گذارم." },
  { id: "ali", name: "علی رضایی", craft: "مسگر", city: "کاشان", verified: true, photo: "artist-metal",
    bio: "مسگری کار خانوادگی ماست و من نسل سوم این کارگاهم. ظرف را با چکش شکل می‌دهم و نقشش را با قلم می‌زنم؛ صدای چکش هنوز از راسته‌ی مسگرهای بازار کاشان می‌آید." },
  { id: "kaveh", name: "کاوه یزدانی", craft: "سفالگر", city: "میبد", verified: false, photo: "artist-potter",
    bio: "در میبد، کوزه و گلدان را به همان شیوه‌ای می‌سازم که قرن‌ها اینجا ساخته‌اند و در کوره‌ی هیزمی می‌پزم. لعابشان یکدست نیست و من همین را دوست دارم." },
  { id: "narges", name: "نرگس بهرامی", craft: "گلیم‌باف", city: "شیراز", verified: true, photo: "artist-loom",
    bio: "گلیم را روی دار افقی می‌بافم، با پشمی که خودم رنگ می‌کنم؛ با روناس و پوست انار و پوست گردو. نقش‌ها را از گلیم‌های ایل یاد گرفته‌ام." },
  { id: "hamid", name: "حمید صالحی", craft: "خراط و منبت‌کار", city: "آباده", verified: false, photo: "artist-chisel",
    bio: "چوب گردو و گلابی را از باغ‌های همین اطراف می‌خرم. قاشق را با دست می‌تراشم و کاسه را خراطی می‌کنم، و فقط روغن گیاهی به آن می‌زنم تا برای غذا بی‌خطر باشد." },
  { id: "zahra", name: "زهرا موسوی", craft: "حصیرباف", city: "رشت", verified: false, photo: "artist-basket-weave",
    bio: "کولش و ترکه را از کنار شالیزارهای گیلان جمع می‌کنم و سبد می‌بافم، همان‌طور که زن‌های روستایمان سال‌ها بافته‌اند." },
  { id: "mina", name: "مینا رحیمی", craft: "قلاب‌باف", city: "همدان", verified: false, photo: null,
    bio: "عصرها با کاموای پشمی قلاب‌بافی می‌کنم؛ پتو، شال و رومبلی. رنگ‌ها را از گل‌های باغچه‌ی خانه برمی‌دارم." },
];
