#!/usr/bin/env tsx
/**
 * Valida as mesmas rotas críticas no HTML emitido pelo build.
 * Nitro: renderização direta pelo worker compilado. SSG legado: arquivos estáticos.
 * Nunca usa dev server, arquivos fonte ou dist obsoleto como fallback de Nitro.
 */
import { validateRenderedRoutes } from "./validate-rendered-routes.mjs";

const CRITICAL: string[] = [
  "/",
  "/servicos",
  "/locais",
  "/precos",
  "/orcamento-quiz",
  "/hub-prestadores",
  "/blog",
  "/contato",
  "/curitiba",
  "/sao-jose-dos-pinhais",
  "/pinhais",
  "/colombo",
  "/araucaria",
  "/campo-largo",
  "/tecnicos",
  "/eletronicos",
  "/construcao",
  "/eletrica",
  "/hidraulica",
  "/pintura",
  "/marido-de-aluguel",
  "/informatica",
  "/cftv",
  "/montagem-moveis",
  "/local/eletricista-batel-curitiba",
  "/local/encanador-centro-curitiba",
  "/capital/sao-paulo",
];

(async () => {
  try {
    const { mode, issues } = await validateRenderedRoutes(CRITICAL, process.cwd(), {
      expectedCanonicalOrigin: "https://www.mestredosservicos.com.br",
    });
    const errors = issues.filter((i) => i.level === "error");
    const warns = issues.filter((i) => i.level === "warn");

    console.log(`\n[ssg-validate] ${CRITICAL.length} rotas críticas verificadas (${mode})`);
    console.log(`  ${errors.length} erro(s), ${warns.length} aviso(s)\n`);
    for (const i of issues) {
      const tag = i.level === "error" ? "✗" : "!";
      console.log(`  ${tag} ${i.route}: ${i.msg}`);
    }
    if (errors.length === 0) console.log("✓ todas as rotas críticas emitiram HTML com SEO completo");
    process.exitCode = errors.length > 0 ? 1 : 0;
  } catch (error) {
    console.error("✗", error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
})();
