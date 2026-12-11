import { cp, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "www");
await mkdir(output, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js", "manifest.webmanifest", "sw.js"]) {
  await cp(resolve(root, file), resolve(output, file));
}
await cp(resolve(root, "assets"), resolve(output, "assets"), { recursive: true, force: true });

console.log("FITOUT web files are ready in www/.");

