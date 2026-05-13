import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Static-analysis test: every page/template file must render at most ONE
 * WhatsAppCTAButton per logical CTA section. We forbid two consecutive
 * WhatsAppCTAButton tags inside the same parent (which is how the legacy
 * "two buttons side-by-side" duplication appeared) and we forbid raw
 * `<a href="https://wa.me/...">` paired with `<Button` in the same hero —
 * use the WhatsAppCTAButton component instead.
 */

const ROOT_DIRS = ["src/components", "src/pages"];

function walk(dir: string): string[] {
  let out: string[] = [];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    const s = statSync(p);
    if (s.isDirectory()) out = out.concat(walk(p));
    else if (p.endsWith(".tsx")) out.push(p);
  }
  return out;
}

const files = ROOT_DIRS.flatMap(walk);

describe("WhatsApp CTA — single source of truth", () => {
  it("never renders two <WhatsAppCTAButton /> back-to-back in the same parent", () => {
    const offenders: string[] = [];
    const dupRe = /<WhatsAppCTAButton\b[^>]*\/>\s*<WhatsAppCTAButton\b/;
    for (const f of files) {
      const src = readFileSync(f, "utf8");
      if (dupRe.test(src)) offenders.push(f);
    }
    expect(offenders, `duplicate CTAs in:\n${offenders.join("\n")}`).toEqual([]);
  });

  it("page/template files do not mix raw wa.me anchors with Button in a hero block", () => {
    // Allowed exceptions: the dedicated CTA components themselves, and
    // tiny UX surfaces (WhatsAppFloat / PriceWhatsAppCTA) which are
    // intentionally a single anchor + button pair.
    const allowed = new Set([
      "src/components/WhatsAppCTAButton.tsx",
      "src/components/WhatsAppFloat.tsx",
      "src/components/PriceWhatsAppCTA.tsx",
      "src/components/WhatsAppQuizDialog.tsx",
      "src/components/GlobalWhatsAppQuizInterceptor.tsx",
      "src/components/LazyWhatsAppQuizDialog.tsx",
    ]);
    const offenders: string[] = [];
    const heroRe = /href=["'`]https:\/\/wa\.me\/[^"'`]+["'`][\s\S]{0,400}?<Button\b/;
    for (const f of files) {
      if (allowed.has(f.replaceAll("\\", "/"))) continue;
      const src = readFileSync(f, "utf8");
      // Only flag templates / page-level files, not data/config helpers.
      if (!/Template\.tsx$/.test(f) && !f.includes("/pages/")) continue;
      if (heroRe.test(src)) offenders.push(f);
    }
    expect(offenders, `raw wa.me + <Button> still present in:\n${offenders.join("\n")}`).toEqual([]);
  });
});
