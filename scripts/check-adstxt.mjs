// Gate de build: garante que public/ads.txt existe e contém a linha do publisher AdSense.
import { readFileSync, existsSync } from "node:fs";

const PUB = "pub-3762170279587706";
const PATHS = ["public/ads.txt", "dist/ads.txt"];
let checked = 0;

for (const p of PATHS) {
  if (!existsSync(p)) continue;
  checked++;
  const txt = readFileSync(p, "utf8");
  const line = txt
    .split("\n")
    .map((l) => l.trim())
    .find((l) => !l.startsWith("#") && l.includes(PUB));
  if (!line) {
    console.error(`[ads.txt] ${p}: linha do publisher ${PUB} ausente.`);
    process.exit(1);
  }
  const parts = line.split(",").map((s) => s.trim());
  if (parts[0] !== "google.com" || parts[2] !== "DIRECT" || parts[3] !== "f08c47fec0942fa0") {
    console.error(`[ads.txt] ${p}: formato inválido -> ${line}`);
    process.exit(1);
  }
  console.log(`[ads.txt] ${p}: OK (${line})`);
}

if (checked === 0) {
  console.error("[ads.txt] nenhum arquivo ads.txt encontrado.");
  process.exit(1);
}
