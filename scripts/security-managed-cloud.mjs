import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

// Baseline da main em 06/12/2026, anterior à calculadora. Nenhum acesso remoto.
export const MANAGED_CLOUD_BASELINE = "839b016cd414122262a5dd8f8a620b3a9b8ae733";

const protectedPrefixes = [
  "supabase/", "drizzle/", "src/integrations/", "src/lib/server/",
  "src/lib/mcp/", ".lovable/mcp/",
];
const protectedFiles = new Set([
  "drizzle.config.ts", ".lovable/project.json", ".wrangler/deploy/config.json",
  "src/lib/invokeFunction.ts", "src/lib/accountAuth.ts",
]);

export function isManagedBackendPath(path) {
  return protectedPrefixes.some((prefix) => path.startsWith(prefix))
    || protectedFiles.has(path)
    || /\.sql$/i.test(path)
    || path.split("/").some((part) => /^\.env(?:\.|$)/.test(part))
    || /\.server\.[cm]?[jt]sx?$/.test(path);
}

// Indicadores de alta confiança. Não imprimir o valor, nem o trecho de código.
export function credentialKind(line) {
  if (/-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/.test(line)) return "private-key";
  if (/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/.test(line)) return "github-token";
  if (/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/.test(line)) return "aws-access-key";
  if (/\bsb_secret_[A-Za-z0-9_-]{16,}\b/.test(line)) return "backend-secret";
  if (/\bpostgres(?:ql)?:\/\/[^:\s"'<>]+:[^@\s"'<>]+@[^/\s"'<>]+/i.test(line)) return "database-url-with-password";
  for (const match of line.matchAll(/\beyJ[A-Za-z0-9_-]+\.(eyJ[A-Za-z0-9_-]+)\.[A-Za-z0-9_-]+\b/g)) {
    try {
      const payload = JSON.parse(Buffer.from(match[1], "base64url").toString("utf8"));
      if (payload.role === "service_role" || payload.role === "supabase_admin") return "privileged-jwt";
    } catch { /* Não é um JWT decodificável. */ }
  }
  return null;
}
export function inspectAddedLines(diff) {
  const findings = [];
  let hunk = false;
  for (const line of diff.split("\n")) {
    if (line.startsWith("diff --git ")) hunk = false;
    else if (line.startsWith("@@ ")) hunk = true;
    else if (hunk && line.startsWith("+")) {
      const kind = credentialKind(line.slice(1));
      if (kind) findings.push({ kind }); // não revelar caminhos ou valores de possíveis segredos
    }
  }
  return findings;
}

export function checkRepository({ cwd = process.cwd(), base = MANAGED_CLOUD_BASELINE, head = "HEAD" } = {}) {
  const git = (...args) => execFileSync("git", args, {
    cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"],
  });
  // Não aprovar checkout incompleto, referência inexistente ou baseline sem ancestralidade.
  git("cat-file", "-e", base + "^{commit}");
  git("cat-file", "-e", head + "^{commit}");
  git("merge-base", "--is-ancestor", base, head);
  const paths = git("diff", "--no-ext-diff", "--no-textconv", "--no-renames", "--name-only", "-z", base, head, "--")
    .split("\0").filter(Boolean);
  const protectedChanges = paths.filter(isManagedBackendPath);
  const diff = git("diff", "--no-ext-diff", "--no-textconv", "--no-renames", "--no-color", "--unified=0", base, head, "--");
  const findings = inspectAddedLines(diff);
  return { protectedChanges, findings, changedFiles: paths.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = checkRepository();
    console.log("## Security Scan Gate — Lovable Cloud gerenciado");
    console.log("Baseline Git: " + MANAGED_CLOUD_BASELINE);
    console.log("Arquivos alterados avaliados: " + result.changedFiles);
    console.log("Arquivos protegidos alterados: " + result.protectedChanges.length);
    console.log("Indicadores de credenciais adicionados: " + result.findings.length);
    console.log("Escopo: integridade de código versionado e indicadores de segredos; banco em runtime não auditável pelo GitHub.");
    if (result.protectedChanges.length || result.findings.length) {
      for (const path of result.protectedChanges) console.error("Alteração de backend/configuração protegida: " + JSON.stringify(path));
      for (const { kind } of result.findings) console.error("Indicador de credencial: " + kind);
      process.exitCode = 1;
    } else {
      console.log("PASS — arquivos de backend preservados; nenhum indicador de credencial nas linhas adicionadas.");
    }
  } catch {
    console.error("FAIL — não foi possível validar a integridade Git; verifique checkout e baseline.");
    process.exitCode = 1;
  }
}
