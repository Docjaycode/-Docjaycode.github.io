import { readFile, writeFile } from "node:fs/promises";

const manifestPath = "www/manifest.webmanifest";
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest.icons = (manifest.icons || []).map(icon => ({ ...icon, type: "image/webp" }));
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

console.log("PWA manifest icon types are ready for WebP assets.");

