#!/usr/bin/env node
/**
 * Verifies that every PrecisoTecnicoBanner asset (default + 4 variants)
 * exists in /public/banners for both formats (gif, png) and the -640 mobile
 * variants used in srcSet. Logs missing files and exits non-zero on failure.
 */
import fs from "node:fs";
import path from "node:path";

const VARIANTS = ["", "-informatica", "-cftv", "-eletrica", "-ar-condicionado"];
const SUFFIXES = ["", "-640"];
const FORMATS = ["gif", "png"];
const root = path.resolve(process.cwd(), "public/banners");

let missing = [];
let ok = 0;
for (const v of VARIANTS) {
  for (const s of SUFFIXES) {
    for (const f of FORMATS) {
      const file = `preciso-de-um-tecnico${v}${s}.${f}`;
      const full = path.join(root, file);
      if (!fs.existsSync(full)) missing.push(file);
      else ok++;
    }
  }
}
console.log(`[banners] OK ${ok} | missing ${missing.length}`);
if (missing.length) {
  console.error("Missing banner assets:\n - " + missing.join("\n - "));
  process.exit(1);
}