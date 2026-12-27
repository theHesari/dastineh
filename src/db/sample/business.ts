// Fictional buyers and activity for dev and tests (F-21 admin): spread over the last eight weeks so the admin
// overview, charts and queues have something to show. Phones start 0912 (e2e cleans up 0913 numbers only).
export const sampleBuyers = [
  "لیلا کریمی", "رضا محمدی", "نگار صادقی", "امید حسینی", "سمیرا رستمی", "حامد نوروزی",
  "پریسا جعفری", "بهرام قاسمی", "مهسا افشار", "کیان مرادی", "شیرین اکبری", "آرش کاظمی",
].map((name, i) => ({ name, phone: `0912000${String(100 + i).padStart(4, "0")}`, daysAgo: 56 - i * 4 }));

const cities = [["تهران", "تهران"], ["اصفهان", "اصفهان"], ["فارس", "شیراز"], ["خراسان رضوی", "مشهد"], ["گیلان", "رشت"], ["آذربایجان شرقی", "تبریز"]];
export const address = (i: number) => {
  const [province, city] = cities[i % cities.length];
  return { province, city, street: `خیابان شماره‌ی ${i + 3}، پلاک ${12 + i}`, postal_code: String(1000000000 + i * 7919).slice(0, 10) };
};

type Status = "awaiting_payment" | "paid" | "shipped" | "delivered" | "cancelled" | "returned";
// [buyer index, days ago, status, [work id, qty][]]
export const sampleOrders: [number, number, Status, [string, number][]][] = [
  [0, 52, "delivered", [["bowl", 1], ["spoon", 2]]], [1, 49, "delivered", [["earring", 1]]], [2, 45, "delivered", [["cloth", 1]]],
  [3, 41, "returned", [["jug", 1]]], [0, 38, "delivered", [["teapot", 1]]], [4, 35, "delivered", [["necklace", 1]]],
  [5, 31, "delivered", [["baskets", 2]]], [6, 28, "delivered", [["kilim", 1]]], [7, 25, "cancelled", [["blanket", 1]]],
  [2, 22, "delivered", [["fish-plates", 1], ["bud-vase", 1]]], [8, 19, "delivered", [["agate-earring", 1]]], [9, 16, "shipped", [["coffee-pot", 1]]],
  [3, 13, "delivered", [["rose-hoop", 1]]], [10, 11, "shipped", [["copper-vase", 1]]], [4, 9, "paid", [["wood-bowls", 2]]],
  [11, 7, "paid", [["beads", 1]]], [1, 6, "awaiting_payment", [["candle", 2]]], [5, 4, "paid", [["patch-kilim", 1]]],
  [6, 3, "awaiting_payment", [["jars", 1]]], [7, 2, "awaiting_payment", [["bowl", 1], ["candle", 1]]], [8, 1, "paid", [["earring", 1]]],
  [9, 0, "awaiting_payment", [["teapot", 1]]],
];

export const samplePlans: Record<string, "studio" | "pro"> = { narges: "pro", ali: "pro" };

// Open queues for the team: verification requests, reports (never on «cloth», which e2e uses), buyers' and artists' messages.
export const sampleVerifications: [string, "requested" | "reviewing"][] = [["kaveh", "requested"], ["zahra", "reviewing"]];
export const sampleReports: [string, "factory" | "resold" | "misleading", number][] = [["jug", "misleading", 3], ["blanket", "factory", 1], ["blanket", "resold", 0]];
export const sampleWishes: ["wish" | "question", string, string | null, number][] = [
  ["wish", "سرویس چای‌خوری مسی برای شش نفر", "09120000101", 5],
  ["wish", "قلمدان نقاشی‌شده", null, 3],
  ["wish", "انگشتر نقره با عقیق یمنی", "09120000105", 1],
  ["question", "کار شکستنی را چطور بسته‌بندی کنم؟", "09120000201", 2],
  ["question", "اگر خریدار کار را پس بفرستد، هزینه‌ی ارسال با کیست؟", "09120000202", 0],
];
