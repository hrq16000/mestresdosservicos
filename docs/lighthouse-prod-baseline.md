# Lighthouse — domínio publicado (www.mestredosservicos.com.br)

Execução: Lighthouse 12, Chrome headless, home `/`.
Estado medido: **produção atual (antes)** — as mudanças desta rodada (logo nova, filtro de serviço em /cases-b2b, prefill do chamado) ainda não estavam publicadas.

| Métrica | Mobile (antes) | Desktop (antes) |
|---|---|---|
| Performance | 55 | 92 |
| LCP | 5,0 s | 1,1 s |
| TTFB (root document) | 60 ms | 100 ms |
| Requests | 79 | 84 |
| TBT | 600 ms | 90 ms |
| CLS | 0,006 | 0,002 |

## Leitura
- TTFB está excelente nos dois form factors — o gargalo mobile é execução de JS (TBT 600 ms) empurrando o LCP para 5,0 s.
- Desktop já está em faixa boa (LCP 1,1 s).
- Próximas alavancas mobile: reduzir JS de terceiros/above-the-fold, adiar hidratação de blocos não críticos e manter o lazy-loading por bairro.

## Depois
Republicar e reexecutar os mesmos dois comandos para preencher a coluna "depois":

```
npx lighthouse@12 https://www.mestredosservicos.com.br/ --preset=desktop --quiet --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=lh-desktop.json
npx lighthouse@12 https://www.mestredosservicos.com.br/ --quiet --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=lh-mobile.json
```
