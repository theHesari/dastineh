import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const MAX_BYTES = 8 * 1024 * 1024;
const FORMATS = new Set(["jpeg", "png", "webp"]);
const MAX_PIXELS = 40_000_000; // decoding guard: a small file can still be a huge image
// shortcut: local disk; move to the Iranian cloud's object storage before launch.
export const UPLOAD_DIR = () => process.env.UPLOAD_DIR ?? join(process.cwd(), "uploads");

// F-11.R7: check the real format (not the claimed type), resize, re-encode to WebP — sharp drops EXIF/GPS.
export async function processImage(file: File): Promise<{ ok: true; url: string } | { ok: false; reason: "type" | "size" }> {
  if (file.size > MAX_BYTES) return { ok: false, reason: "size" };
  const input = Buffer.from(await file.arrayBuffer());
  const meta = await sharp(input).metadata().catch(() => undefined);
  if (!meta?.format || !FORMATS.has(meta.format)) return { ok: false, reason: "type" };
  if ((meta.width ?? 0) * (meta.height ?? 0) > MAX_PIXELS) return { ok: false, reason: "size" };
  const output = await sharp(input, { limitInputPixels: MAX_PIXELS }).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  const name = `${randomUUID()}.webp`;
  await mkdir(UPLOAD_DIR(), { recursive: true });
  await writeFile(join(UPLOAD_DIR(), name), output);
  return { ok: true, url: `/media/${name}` };
}
