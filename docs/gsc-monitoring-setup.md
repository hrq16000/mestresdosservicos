# Monitoramento pós-publicação — GSC, Core Web Vitals e uptime

Guia operacional dos gates automáticos que rodam depois de cada publicação.

## 1. Pipeline (CI/CD)

`.github/workflows/build.yml` (a cada push/PR na `main`):

| Etapa | Comando | Bloqueia deploy? |
| --- | --- | --- |
| Typecheck + testes unitários | `bunx tsc --noEmit`, `bun run test` | sim |
| Build + prerender + sitemaps/robots | `bun run build`, `check:sitemaps`, `check:robots` | sim |
| QA consolidado de rotas | `bun run qa:report` | não (soft, gera artifact) |
| Hidratação SSR | `playwright test e2e/hydration.spec.ts` | sim |
| Contraste WCAG do CTA WhatsApp | `bun run test:e2e:price-hint` | sim |
| Core Web Vitals do cluster local | `bun run test:e2e:vitals` | sim |
| Rich Results / schema.org | `bun run check:rich-results` | sim |
| Lighthouse mobile/desktop | `lighthouserc.*.json` | sim (budgets) |

Todos os relatórios ficam no artifact **seo-validation-reports** (`reports/`).

`.github/workflows/prod-monitoring.yml` roda a cada 6 h, sob demanda e após cada build:

- `bun run smoke:prod` — rotas críticas, H1, robots e redirects na produção.
- `bun run monitor:prod` — uptime, p95 de latência (limite 3000 ms, medido após warm-up) e taxa de erro (limite 2 %).
- `bun run monitor:gsc-local` — amostra 40 URLs `/local/*` e valida HTTP 200 + canonical self + ausência de `noindex` (limite 98 % indexável).

Alertas: defina o secret `ALERT_WEBHOOK_URL` (Slack/Discord/webhook). Sem ele, os limites ainda quebram o job.

## 2. Search Console

1. Propriedade de domínio `mestredosservicos.com.br` (inclui `www` e subdomínios).
2. Sitemaps enviados: `sitemap-index.xml` (agrega todos os demais).
3. Verificar semanalmente:
   - **Páginas** → "Não indexadas": comparar com `reports/gsc-local-monitor.json`.
   - **Core Web Vitals** → URLs "Precisa de melhoria" (cruzar com o Lighthouse do CI).
   - **Resultados aprimorados** → Breadcrumb, FAQ, LocalBusiness/Service sem erros.
4. Após publicações grandes, forçar rastreio dos hubs: `/`, `/informatica`, `/facilities`, `/areas-atendidas`, `/diretorio-de-localidades`.

## 3. Rollback

```bash
bun run release:list     # releases disponíveis em .lovable/releases/
bun run rollback         # restaura a última build estável em dist/
```

O `postbuild` grava a release automaticamente (`scripts/release-tag.mjs`) após o health-check passar, então sempre há um ponto de retorno. Depois do rollback, publique novamente para promover a build estável e rode `bun run smoke:prod` para confirmar.

## 4. Limites configuráveis

| Variável | Default | Onde |
| --- | --- | --- |
| `MAX_LATENCY_MS` | 3000 | `scripts/prod-monitor.mjs` |
| `MAX_ERROR_RATE` | 0.02 | `scripts/prod-monitor.mjs` |
| `--threshold` (indexação) | 0.98 | `scripts/gsc-local-monitor.mjs` |
| `PROD_BASE_URL` | `https://mestredosservicos.com.br` | ambos |

## 5. Observação conhecida — canonical no HTML bruto

O `<link rel="canonical">` e a meta `robots` são injetados durante a hidratação
(helmet-compat), portanto não aparecem no HTML servido antes do JS. O Googlebot
renderiza JS e enxerga os valores corretos (validado em produção), por isso o
`monitor:gsc-local` trata essa ausência como **aviso**, e não como falha. Falha
apenas quando: status != 200, `noindex` presente ou canonical apontando para
outra URL.
