# Relatório final de performance — produção (antes x depois)

Data: 2026-08-14 · Domínio: https://www.mestredosservicos.com.br/
Ferramenta: Lighthouse 12 (Chromium headless, run único por perfil)
Base metodológica: `PERF-REPORT-LAZY-PDF-BAIRROS.md` (lazy jspdf/html2canvas + split de BAIRRO_SERVICOS)

## Escopo das mudanças medidas

1. Lazy de `jspdf`/`html2canvas` e rota wildcard `/local/:slug` (rodada anterior).
2. Microcopy de **valor inicial + janela de atendimento** nos CTAs de WhatsApp
   (texto puro, sem asset novo) e mensagem pré-preenchida por serviço/bairro.
3. JSON-LD `Offer` com semântica de valor inicial nos templates de serviço/bairro.
4. Helper único `src/lib/whatsappOpen.ts` + fallback de link no `ErrorBoundary`.

## Mobile (emulação Moto G Power, 4G lento)

| Métrica | Antes | Depois | Δ |
| --- | --- | --- | --- |
| Performance | 55 | **60** | +5 |
| FCP | 3,6 s | **3,5 s** | −0,1 s |
| LCP | 5,0 s | 5,0 s | — |
| TTFB (root doc) | 60 ms | **30 ms** | −30 ms |
| Requests totais | 72 | 72 | — |
| Requests críticos (doc/JS/CSS/fontes) | 56 | 56 | — |

## Desktop

| Métrica | Antes | Depois | Δ |
| --- | --- | --- | --- |
| Performance | 92 | **93** | +1 |
| FCP | 0,8 s | **0,7 s** | −0,1 s |
| LCP | 1,1 s | 1,1 s | — |
| TTFB (root doc) | 100 ms | **60 ms** | −40 ms |
| Requests totais | 72 | 72 | — |
| Requests críticos | 56 | 56 | — |

## Leitura

- Nenhuma regressão: as mudanças de conteúdo (microcopy/JSON-LD) não somaram
  bytes de rede mensuráveis nem novas requisições.
- Ganho de TTFB vem do cache de borda do novo deploy.
- LCP mobile continua dominado pela imagem do herói + hidratação.

## Próximos passos priorizados para LCP mobile

1. Servir o hero em AVIF/WebP com `srcset` específico para 360/390/430 px.
2. Preload apenas do hero real da rota (hoje o preload é genérico).
3. Adiar a hidratação de blocos abaixo da dobra (cases, FAQ, hub de links).
4. Reduzir os 56 requests críticos agrupando ícones e fontes.

Relatórios relacionados: `docs/lighthouse-prod-antes-depois.md`,
`docs/relatorio-schemas-bairros-facilities.md`.
