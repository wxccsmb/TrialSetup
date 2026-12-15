import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const from = path.join(root, "out");
const to = path.join(root, "docs");

if (!fs.existsSync(from)) {
  throw new Error("Missing out/. Run next build first.");
}

fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
fs.writeFileSync(path.join(to, ".nojekyll"), "");
console.log("Copied out/ -> docs/ (+ .nojekyll)");
