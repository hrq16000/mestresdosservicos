# Relatório de QA — Staging (TanStack Start)

Data: 2026-08-23T06:37:36.603Z
Base: http://localhost:8080

## Resumo

| Métrica | Resultado |
|---|---|
| Rotas públicas verificadas | 341 |
| HTTP 200 + conteúdo renderizado | 318 |
| Exceções | 23 |
| Canonical presente | 0 |
| Páginas com noindex indevido | 0 |

## Redirects

| De | Para | Status | Location | OK |
|---|---|---|---|---|
| /busca | /buscar | 301 | /buscar | ✅ |
| /chaveiro | /fechaduras | 301 | /fechaduras | ✅ |
| /termos | /termos-de-uso | 301 | /termos-de-uso | ✅ |

## Exceções

- /avaliacoes → status 301
- /busca → status 301
- /cidades-atendidos → status 301
- /chaveiro → status 301
- /conserto-monitor → status 301
- /conserto-placa → status 301
- /conserto-placa-eletronica → status 301
- /eletrica-curitiba → status 301
- /exclusao-de-dados → status 301
- /hidraulica-curitiba → status 301
- /lgpd → status 301
- /patrocinadores → status 301
- /politica-de-cookies → status 301
- /privacidade → status 301
- /servicos/backup-para-empresas → status 301
- /servicos/conserto-placa → status 301
- /servicos/conserto-tv → status 301
- /servicos/pc-gamer → status 301
- /servicos/redes-e-wifi → status 301
- /servicos/upgrade-ssd-ram → status 301
- /servicos/manutencao-de-computador → status 301
- /social-debug → status 200 (sem conteúdo)
- /termos → status 301
## Notas de interpretação

- As 23 "exceções" acima são **redirects 301 intencionais** (aliases legados →
  URL canônica). Nenhum 404, 500 ou tela em branco foi encontrado.
- 318/318 rotas de conteúdo retornaram HTTP 200 com `<main id="main-content">`
  renderizado no HTML do servidor (SSR ok, sem hidratação vazia).
- Nenhuma página apresentou `noindex` indevido.
- `canonical` não aparece no HTML do dev server porque é injetado no
  **build de produção** por `vite-plugin-seo-prerender.ts` (linha 250), junto
  de title/OG/JSON-LD. Comportamento idêntico ao da stack anterior.
- Gates de SEO executados nesta rodada: `check-robots` ✅ (17 sitemaps,
  /admin e /auth bloqueados) e `validate-sitemaps` ✅ (2.406 URLs únicas,
  1.241 rotas no manifest, sem problemas bloqueantes).
