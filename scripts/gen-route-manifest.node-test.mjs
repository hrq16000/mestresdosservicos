import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("TanStack interpolated, standalone, static and nested routes reach sitemap guards", () => {
  const cwd=mkdtempSync(join(tmpdir(),"mds-route-manifest-"));
  try {
    for (const p of ["index.tsx","__root.tsx","alarmes-{$citySlug}.tsx","interfonia-{$citySlug}.tsx","marca/$slug.tsx","blog/index.tsx","api/fn/$name.ts","facilities/cases/$slug.tsx"]) {
      const dest=join(cwd,"src/routes",p);
      mkdirSync(join(dest,".."),{recursive:true});
      writeFileSync(dest,"");
    }
    execFileSync(process.execPath,[fileURLToPath(new URL("./gen-route-manifest.mjs",import.meta.url))],{cwd});
    const result=readFileSync(join(cwd,"scripts/.generated/route-manifest.txt"),"utf8");
    for(const expected of ["/","/alarmes-:citySlug","/interfonia-:citySlug","/marca/:slug","/blog","/facilities/cases/:slug"]) assert.ok(result.includes('path="'+expected+'"'),expected);
    assert.doesNotMatch(result,/\{\$|__root|\/api\//);
  } finally { rmSync(cwd,{recursive:true,force:true}); }
});
