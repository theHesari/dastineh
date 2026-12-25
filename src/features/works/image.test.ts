// @vitest-environment node
import sharp from "sharp";
import { afterAll, expect, it } from "vitest";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { processImage, UPLOAD_DIR } from "./image";

process.env.UPLOAD_DIR = join(process.cwd(), "uploads-test");
afterAll(() => rmSync(UPLOAD_DIR(), { recursive: true, force: true }));

const jpegWithGps = () =>
  sharp({ create: { width: 40, height: 30, channels: 3, background: "#a8362a" } })
    .jpeg()
    .withExif({ IFD3: { GPSLatitudeRef: "N", GPSLatitude: "35/1 41/1 0/1" } })
    .toBuffer();

it("re-encodes to WebP without metadata", async () => {
  const input = await jpegWithGps();
  expect((await sharp(input).metadata()).exif).toBeDefined();
  const r = await processImage(new File([new Uint8Array(input)], "bowl.jpg", { type: "image/jpeg" }));
  if (!r.ok) throw new Error(r.reason);
  expect(r.url).toMatch(/^\/media\/[0-9a-f-]+\.webp$/);
  const out = await sharp(join(UPLOAD_DIR(), r.url.split("/").pop()!)).metadata();
  expect(out.format).toBe("webp");
  expect(out.exif).toBeUndefined();
});

it("refuses images with too many pixels (memory guard)", async () => {
  const huge = await sharp({ create: { width: 8000, height: 6000, channels: 3, background: "#fff" } }).png({ compressionLevel: 9 }).toBuffer();
  expect(await processImage(new File([new Uint8Array(huge)], "huge.png", { type: "image/png" }))).toEqual({ ok: false, reason: "size" });
});

it("rejects files that are not images, and oversized files", async () => {
  expect(await processImage(new File(["hello"], "x.png", { type: "image/png" }))).toEqual({ ok: false, reason: "type" });
  const big = new File([new Uint8Array(8 * 1024 * 1024 + 1)], "big.jpg", { type: "image/jpeg" });
  expect(await processImage(big)).toEqual({ ok: false, reason: "size" });
});
