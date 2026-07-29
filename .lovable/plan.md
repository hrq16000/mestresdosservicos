# Roadmap de Melhorias — Mestre dos Serviços

Você listou 13 frentes de trabalho de porte alto. Executar tudo em uma única entrega inflaria o PR, aumentaria risco de regressão (o site já teve tela branca duas vezes esse mês) e gastaria créditos desproporcionalmente. Proponho quebrar em 4 ondas entregáveis, cada uma auto-contida e verificável. Confirme a ordem (ou reprioritize) que eu executo onda a onda.

## Onda 1 — Segurança e Rastreabilidade (base)
Foco: fechar o ciclo do finding de hoje e blindar novas regressões.

1. **Re-scan de segurança** e report de findings zerados (ou lista residual).
2. **Audit log de quiz-photos**: tabela `storage_audit_log` (bucket, path, action, actor, ip, ua, ts) alimentada pela edge function `quiz-upload` em upload e por uma nova `quiz-delete` em deletes. Painel admin lista/filtra por período/action.
3. **Signed upload URLs**: `quiz-upload` deixa de receber o binário e passa a emitir `createSignedUploadUrl` (TTL 5min). Frontend faz `PUT` direto no Storage. Reduz superfície do service role, mantém validação de MIME/tamanho no callback de finalização.
4. **CI security gate**: workflow `security-scan.yml` que roda a cada PR, consulta `security--get_scan_results` via script Node autenticado e falha o job se houver findings `level=warn|error` novos vs. baseline commitado em `.security/baseline.json`.

## Onda 2 — CI/CD Rígido (qualidade de deploy)
Foco: nenhum deploy quebrado passa.

5. **Smoke test no PR e pré-deploy**: workflow `smoke.yml` roda `vitest src/test/smoke.test.tsx` + `playwright e2e/smoke.spec.ts` em toda PR e como gate no `build.yml` antes do publish.
6. **Sitemap CI check**: novo `scripts/validate-sitemap-live.ts` que (a) parseia `sitemap-index.xml`, (b) valida cada sub-sitemap, (c) amostra 50 URLs (todas as `/facilities/*` + amostra estatística de `/tecnicos/:cidade/:bairro`), (d) faz `HEAD` esperando 200 e (e) verifica canonical == URL requisitada. Falha o CI em qualquer 4xx/5xx ou canonical divergente.
7. **JSON-LD test**: `scripts/validate-schemas.ts` já existe; estender para exigir `Service`+`FAQPage`+`AggregateRating`+`BreadcrumbList` em toda rota de `/tecnicos/:cidade/:bairro`, `/servicos/*/:cidade` e `/facilities/*`. Roda no `prebuild`.
8. **Crawler 404 estendido**: refatorar o crawler existente para (a) baixar `/` e cada rota-chave, (b) extrair `@font-face src`, `background-image: url(...)` de CSS bundlado e inline, (c) reportar slug + asset quebrado, (d) falhar o job.

## Onda 3 — Observabilidade e Analytics
Foco: enxergar o que acontece em produção.

9. **Sentry alerts**: configurar alert rule via API para `error.type:ChunkLoadError`, `error.type:HydrationError` e `transaction.op:pageload && duration:>5s`. Notificação por e-mail (`pingsolucoes@gmail.com`) e webhook para a edge function `notify-admin` (WhatsApp). Requer `SENTRY_AUTH_TOKEN` (você precisa colar).
10. **Frontend tracking WhatsApp/CTA**: `src/lib/track.ts` já tem `trackWhatsAppClick`. Estender com dimensões custom `utm_source=<page>`, `utm_medium=whatsapp|call`, `utm_term=<bairro>`, `utm_content=<servico>`. Espelhar no Sentry via `Sentry.addBreadcrumb`.
11. **Playwright mobile CTA test**: `e2e/cta-tracking.spec.ts` — viewport iPhone 14, clica WhatsApp e "Ligar" em 3 páginas representativas, intercepta requests a `google-analytics.com/g/collect` e valida `utm_term`/`utm_content` nos params.
12. **PR comment bot**: workflow `pr-report.yml` roda Lighthouse CI + crawler 404, posta comment estruturado (tabela markdown) via `actions/github-script`. Marca regressão quando `LCP > baseline + 15%` ou novos assets 404.

## Onda 4 — Performance e Manutenção Contínua
Foco: manter os ganhos.

13. **Preload crítico por rota**: identificar hero image e fonte principal de cada template, injetar `<link rel="preload" as="image" fetchpriority="high">` via `Helmet` condicional. Medir LCP pré/pós em `PERF-REPORT-*.md`.
14. **Baseline Lighthouse automático**: workflow agendado `nightly-perf.yml` roda Lighthouse nos 10 posts/páginas mais acessadas (fonte: `web_vitals` table, top-10 por `route` últimos 7d), compara com `.lighthouse-baseline.json` e — se todas as métricas estiverem dentro dos thresholds (LCP +10%, CLS +0.02, INP +50ms) — abre PR automático atualizando o baseline via `peter-evans/create-pull-request`.

## Riscos e dependências
- **Signed upload URLs (item 3)** muda o contrato do frontend do quiz. Precisa ser testado em produção antes do release final; sugiro feature flag `VITE_QUIZ_SIGNED_UPLOAD=true` para rollback rápido.
- **Sentry alerts (item 9)** requer `SENTRY_AUTH_TOKEN` com permissão `project:write`. Vou te pedir via `add_secret` quando iniciar a Onda 3.
- **PR comment bot (item 12)** requer que o repo tenha `GITHUB_TOKEN` disponível (nativo em `pull_request` events; sem ação sua).
- **Baseline Lighthouse (item 14)** requer que a URL de produção seja pública e responda em ~1min por página; 10 páginas × 3 runs ≈ 15min de wall clock.

## Como quero prosseguir
Confirme uma das opções:

- **A)** Rodar as 4 ondas em sequência (4 mensagens minhas, uma por onda). Recomendado — cada onda é testada isoladamente.
- **B)** Priorizar apenas Ondas 1+2 agora (segurança + CI) e deixar 3+4 para depois.
- **C)** Reordenar / cortar itens específicos. Diga quais.

Aguardando sua escolha para começar.
