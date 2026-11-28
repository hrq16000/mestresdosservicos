import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { buildOutput } from "./build-output.mjs";

const scripts = dirname(fileURLToPath(import.meta.url));
const run = (cwd, file, ...args) => spawnSync(process.execPath, [resolve(scripts, file), ...args],
  { cwd, encoding: "utf8" });
function fixture(t) {
  const dir = mkdtempSync(resolve(tmpdir(), "mds-build-output-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function goodBuild(cwd, name) {
  const layout = buildOutput(cwd, name);
  mkdirSync(resolve(layout.client, "assets"), { recursive: true });
  mkdirSync(layout.server, { recursive: true });
  writeFileSync(resolve(layout.client, "assets/app.js"), "good content");
  writeFileSync(resolve(layout.server, "index.mjs"), "export default {}");
  writeFileSync(resolve(layout.client, "robots.txt"), "User-agent: *");
  writeFileSync(resolve(layout.client, "sitemap-index.xml"), "<sitemapindex />");
  return layout;
}
function successful(result) {
  assert.equal(result.status, 0, result.stderr + result.stdout);
}

for (const name of [".output", "dist"]) {
  test(`${name}: health, snapshot and rollback use actual output`, (t) => {
    const dir = fixture(t);
    const layout = goodBuild(dir, name);
    if (name === ".output") goodBuild(dir, "dist"); // stale legacy build must not win
    assert.equal(buildOutput(dir).outputPath, name);
    successful(run(dir, "health-check.mjs"));
    successful(run(dir, "release-tag.mjs"));
    const index = JSON.parse(readFileSync(resolve(dir, ".lovable/releases.json"), "utf8"));
    assert.equal(index.releases[0].outputPath, name);
    const asset = resolve(layout.client, "assets/app.js");
    writeFileSync(asset, "changed");
    successful(run(dir, "rollback.mjs"));
    assert.equal(readFileSync(asset, "utf8"), "good content");
  });
}

test("partial Nitro build cannot pass via stale dist or restore incompatible legacy snapshot", (t) => {
  const dir = fixture(t);
  goodBuild(dir, "dist");
  successful(run(dir, "health-check.mjs"));
  successful(run(dir, "release-tag.mjs"));
  const bad = buildOutput(dir, ".output");
  mkdirSync(bad.client, { recursive: true });
  writeFileSync(resolve(bad.client, "diagnostic"), "preserve");
  const result = run(dir, "health-check.mjs");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /build SSR não rodou/);
  assert.match(result.stderr, /snapshot de outro layout/);
  assert.equal(readFileSync(resolve(bad.client, "diagnostic"), "utf8"), "preserve");
  assert.notEqual(run(dir, "rollback.mjs").status, 0);
  assert.equal(existsSync(resolve(bad.client, "diagnostic")), true);
});

test("historical release without layout still restores dist", (t) => {
  const dir = fixture(t);
  const layout = goodBuild(dir, "dist");
  successful(run(dir, "health-check.mjs"));
  successful(run(dir, "release-tag.mjs"));
  const indexPath = resolve(dir, ".lovable/releases.json");
  const index = JSON.parse(readFileSync(indexPath, "utf8"));
  delete index.releases[0].outputPath;
  writeFileSync(indexPath, JSON.stringify(index));
  writeFileSync(resolve(layout.client, "assets/app.js"), "broken");
  successful(run(dir, "rollback.mjs"));
  assert.equal(readFileSync(resolve(layout.client, "assets/app.js"), "utf8"), "good content");
});
test("unexpected output path is rejected", (t) => {
  const dir = fixture(t);
  assert.throws(() => buildOutput(dir, "../"), /Layout de build inválido/);
});
