#!/usr/bin/env node
/**
 * Gate de CI: garante que a chave do IndexNow existe no /public e, quando
 * SITE_URL estiver definido, que ela responde 200 em produção.
 * O /sitemap-status só pode ser marcado como healthy se este check passar.
 */
import { readdirSync, readFileSync } from "node:fs";

const PUBLIC_DIR = new URL("../public/", import.meta.url);
const files = readdirSync(PUBLIC_DIR);
const keyFiles = files.filter((f) => /^[a-f0-9]{8,128}\.txt$/i.test(f));

if (keyFiles.length === 0) {
  console.error("[indexnow] FALHA: nenhum arquivo de chave IndexNow encontrado em public/.");
  process.exit(1);
}

const problems = [];
for (const f of keyFiles) {
  const key = f.replace(/\.txt$/i, "");
  const content = readFileSync(new URL(f, PUBLIC_DIR), "utf8").trim();
  if (content !== key) {
    problems.push(`${f}: conteúdo ("${content.slice(0, 20)}") difere do nome do arquivo.`);
  }
}

const base = process.env.SITE_URL || process.env.PUBLIC_SITE_URL;
if (base) {
  for (const f of keyFiles) {
    const url = new URL(`/${f}`, base).toString();
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (res.status !== 200) problems.push(`${url} retornou ${res.status} (esperado 200).`);
      else console.log(`[indexnow] OK 200 -> ${url}`);
    } catch (e) {
      problems.push(`${url} inacessível: ${e.message}`);
    }
  }
} else {
  console.log("[indexnow] SITE_URL não definido — validando apenas os arquivos locais.");
}

if (problems.length) {
  console.error("[indexnow] FALHA:\n- " + problems.join("\n- "));
  process.exit(1);
}

console.log(`[indexnow] OK — ${keyFiles.length} chave(s) válida(s): ${keyFiles.join(", ")}`);