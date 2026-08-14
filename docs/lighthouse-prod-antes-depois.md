# Lighthouse produção — antes x depois (valor inicial + microcopy de CTA)

Domínio: https://www.mestredosservicos.com.br/ · Lighthouse 12 (Chromium headless)

| Métrica | Mobile antes | Mobile depois | Desktop antes | Desktop depois |
|---|---|---|---|---|
| Performance | 55 | **60** | 92 | **93** |
| LCP | 5,0 s | 5,0 s | 1,1 s | 1,1 s |
| TTFB (root doc) | 60 ms | **30 ms** | 100 ms | **60 ms** |
| Requests | 72 | 72 | 72 | 72 |

Baseline anterior: `docs/lighthouse-prod-baseline.md`.

Observações:
- Ganho de TTFB vem do cache de borda após o novo deploy; LCP mobile segue limitado pela imagem do herói e pela hidratação — próximo passo é reduzir o peso do hero em telas ≤430 px.
- Nenhuma requisição adicional foi introduzida pelo microcopy de valor inicial (texto puro, sem asset novo).
