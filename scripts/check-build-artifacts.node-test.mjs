import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { buildOutput } from "./build-output.mjs";

const check = fileURLToPath(new URL("./check-build-artifacts.mjs", import.meta.url));
function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), "mds-artifacts-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return cwd;
}
function fill(cwd, outputPath) {
  const { client, server } = buildOutput(cwd, outputPath);
  mkdirSync(join(client, "assets"), { recursive: true });
  mkdirSync(server, { recursive: true });
  writeFileSync(join(client, "assets", "app.js"), "export {}");
  writeFileSync(join(client, "sitemap-index.xml"), "<sitemapindex />");
  writeFileSync(join(client, "robots.txt"), "User-agent: *");
  writeFileSync(join(server, "index.mjs"), "export default {}");
  return { client, server };
}
function run(cwd) {
  return spawnSync(process.execPath, [check], { cwd, encoding: "utf8" });
}

for (const output of [".output", "dist"]) {
  test(`accepts complete ${output} SSR artifacts`, (t) => {
    const cwd = fixture(t);
    fill(cwd, output);
    const result = run(cwd);
    assert.equal(result.status, 0, result.stderr);
  });
}
test("rejects partial Nitro even when a valid stale dist exists", (t) => {
  const cwd = fixture(t);
  fill(cwd, "dist");
  const { server } = fill(cwd, ".output");
  rmSync(join(server, "index.mjs"));
  const result = run(cwd);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /index\.mjs/);
});
test("rejects empty assets and invalid sitemap index", (t) => {
  const cwd = fixture(t);
  const { client } = fill(cwd, ".output");
  writeFileSync(join(client, "assets", "app.js"), "");
  writeFileSync(join(client, "sitemap-index.xml"), "<html/>");
  const result = run(cwd);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /app\.js/);
  assert.match(result.stderr, /sitemaps inválido/);
});
test("rejects a missing build, even when source sitemap exists", (t) => {
  const cwd = fixture(t);
  mkdirSync(join(cwd, "public"));
  writeFileSync(join(cwd, "public", "sitemap-index.xml"), "<sitemapindex />");
  const result = run(cwd);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /index\.mjs/);
});
