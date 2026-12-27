import { expect, it } from "vitest";
import { firstSentence } from "./firstSentence";

it("takes the first sentence of a story", () => {
  expect(firstSentence("پانزده سال است پشت چرخ می‌نشینم. خاک را از لالجین می‌آورم.")).toBe("پانزده سال است پشت چرخ می‌نشینم.");
  expect(firstSentence("یک خط بدون نقطه\nخط دوم")).toBe("یک خط بدون نقطه");
  expect(firstSentence("کار من ۱.۵ متر است؟ بله.")).toBe("کار من ۱.۵ متر است؟");
});
