import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
]);

export function getGalleryImages(): string[] {
  const dirOnDisk = path.join(process.cwd(), "public", "gallery");
  let entries: string[] = [];

  try {
    entries = fs.readdirSync(dirOnDisk);
  } catch {
    return [];
  }

  return entries
    .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .filter((name) => !name.toLowerCase().startsWith("hero_bg."))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => `/gallery/${encodeURIComponent(name)}`);
}
