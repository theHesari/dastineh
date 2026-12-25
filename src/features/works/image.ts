import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const MAX_BYTES = 8 * 1024 * 1024;
const FORMATS = new Set(["jpeg", "png", "webp"]);
// shortcut: local disk; move to the Iranian cloud's object storage before launch.
export const UPLOAD_DIR = () => process.env.UPLOAD_DIR ?? join(process.cwd(), "uploads");

// F-11.R7: check the real format (not the claimed type), resize, re-encode to WebP — sharp drops EXIF/GPS.
export async function processImage(file: File): Promise<{ ok: true; url: string } | { ok: false; reason: "type" | "size" }> {
  if (file.size > MAX_BYTES) return { ok: false, reason: "size" };
  const input = Buffer.from(await file.arrayBuffer());
  const format = await sharp(input).metadata().then((m) => m.format, () => undefined);
  if (!format || !FORMATS.has(format)) return { ok: false, reason: "type" };
  const output = await sharp(input).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  const name = `${randomUUID()}.webp`;
  await mkdir(UPLOAD_DIR(), { recursive: true });
  await writeFile(join(UPLOAD_DIR(), name), output);
  return { ok: true, url: `/media/${name}` };
}
