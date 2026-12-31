import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const gate = fileURLToPath(new URL("./check-no-email.mjs", import.meta.url));
function check(files) {
  const cwd = mkdtempSync(join(tmpdir(), "mds-no-email-"));
  try {
    for (const [path, content] of Object.entries(files)) {
      const file = join(cwd, path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
    return spawnSync(process.execPath, [gate], { cwd, encoding: "utf8" });
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

test("não confunde dados de testes de src com conteúdo público", () => {
  const result = check({
    "src/test/b2bIntakeContext.test.tsx": "teste@example.invalid",
    "src/lib/__tests__/contact.ts": "teste@example.invalid",
    "src/components/contact.spec.tsx": "teste@example.invalid",
    "src/components/contact.test.tsx": "teste@example.invalid",
    "src/components/Contact.tsx": "Atendimento pela triagem",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /1 arquivos verificados/);
});

test("continua bloqueando e-mail em componente público", () => {
  const result = check({ "src/components/Contact.tsx": "contato@negocio.invalid" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /src\/components\/Contact.tsx:1/);
});

test("continua bloqueando arquivos servidos em public mesmo com nome de teste", () => {
  const result = check({ "public/tests/contact.test.txt": "teste@example.invalid" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /public\/tests\/contact.test.txt:1/);
});

test("continua bloqueando links mailto sem endereço literal", () => {
  const result = check({ "src/components/Contact.tsx": 'href="mailto:"' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /mailto:/);
});