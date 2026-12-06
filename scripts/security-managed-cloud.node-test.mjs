import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { checkRepository, credentialKind, inspectAddedLines, isManagedBackendPath } from "./security-managed-cloud.mjs";

test("protege migrations, integrações, configuração e funções de servidor", () => {
  for (const p of ["supabase/config.toml", "supabase/functions/x/index.ts", "drizzle/schema.ts", "src/integrations/supabase/client.ts", "src/lib/server/fns/x.server.ts", "src/lib/invokeFunction.ts", "src/lib/accountAuth.ts", ".env", "some/.env.local", "new.sql", "src/new.server.ts"]) {
    assert.equal(isManagedBackendPath(p), true, p);
  }
  for (const p of ["src/components/InstallationQuoteFields.tsx", "src/lib/installationQuote.ts", "docs/backend.md", "src/pages/OrcamentoQuiz.tsx"]) assert.equal(isManagedBackendPath(p), false, p);
});

test("rejeita credencial privilegiada sem confundir anon JWT ou referência env", () => {
  const jwt = (role) => Buffer.from(JSON.stringify({ alg: "HS256" })).toString("base64url") + "." +
    Buffer.from(JSON.stringify({ role })).toString("base64url") + ".signature";
  assert.equal(credentialKind(jwt("service_role")), "privileged-jwt");
  assert.equal(credentialKind(jwt("anon")), null);
  assert.equal(credentialKind("sb_" + "secret_" + "x".repeat(24)), "backend-secret");
  assert.equal(credentialKind("gh" + "p_" + "x".repeat(36)), "github-token");
  assert.equal(credentialKind("-----BEGIN " + "PRIVATE KEY-----"), "private-key");
  assert.equal(credentialKind("postgres" + "://user:pass" + "@localhost/db"), "database-url-with-password");
  assert.equal(credentialKind("process.env.SUPABASE_SERVICE_ROLE_KEY"), null);
  const patch = "diff --git a/x b/x\n--- a/x\n+++ b/x\n@@ -1 +1 @@\n-" + jwt("service_role") + "\n+ok\n";
  assert.deepEqual(inspectAddedLines(patch), []);
  assert.deepEqual(inspectAddedLines(patch + "+" + jwt("service_role")), [{ kind: "privileged-jwt" }]);
});

test("integração Git: aceita mudança frontend; bloqueia criação, alteração e remoção de backend, segredos e baseline inválida", () => {
  const cwd = mkdtempSync(join(tmpdir(), "mds-security-"));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const put = (name, value) => {
    const p = join(cwd, name); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, value);
  };
  const commit = (message) => { git("add", "-A"); git("commit", "-m", message); };
  try {
    git("init"); git("config", "user.name", "Test"); git("config", "user.email", "test@example.invalid");
    put("supabase/config.toml", "baseline"); put("drizzle/schema.ts", "schema"); put("src/ui.ts", "old");
    commit("base"); const base = git("rev-parse", "HEAD");
    put("src/ui.ts", "new"); commit("ui");
    assert.deepEqual(checkRepository({ cwd, base }), { protectedChanges: [], findings: [], changedFiles: 1 });
    put("supabase/config.toml", "changed"); rmSync(join(cwd, "drizzle/schema.ts")); put("src/server/new.server.ts", "new");
    put("src/ui.ts", "const key = '" + "sb_" + "secret_" + "x".repeat(24) + "'");
    commit("blocked");
    const result = checkRepository({ cwd, base });
    assert.deepEqual(result.protectedChanges.sort(), ["drizzle/schema.ts", "src/server/new.server.ts", "supabase/config.toml"].sort());
    assert.deepEqual(result.findings, [{ kind: "backend-secret" }]);
    assert.throws(() => checkRepository({ cwd, base: "0".repeat(40) }));
  } finally { rmSync(cwd, { recursive: true, force: true }); }
});
