// Fictional sample listings from the approved UI kit, until Phase 2 adds the database.
import type { Artist, Listing } from "@/types/listing";

const artist = (id: string, name: string, craft: string, city: string, verified: boolean): Artist => ({ id, name, craft, city, verified });

export const listings: Listing[] = [
  { id: "bowl", title: "کاسه‌ی سفالی لعاب‌دار", price: 480000, artist: artist("maryam", "مریم احمدی", "سفالگر", "لالجین", true), placeholderIcon: "bowl" },
  { id: "earring", title: "گوشواره‌ی نقره‌ی دست‌ساز", price: 1250000, artist: artist("sara", "سارا نوری", "زرگر", "اصفهان", true), placeholderIcon: "earring" },
  { id: "cloth", title: "رومیزی سوزن‌دوزی بلوچ", price: 960000, artist: artist("fatemeh", "فاطمه ریگی", "سوزن‌دوز", "زاهدان", false), placeholderIcon: "cloth" },
  { id: "candle", title: "جاشمعی مسی چکش‌کاری‌شده", price: 390000, artist: artist("ali", "علی رضایی", "مسگر", "کاشان", true), placeholderIcon: "candle" },
];
