# Relatório de performance — lazy jspdf/html2canvas + split de BAIRRO_SERVICOS

Data: 2026-06-28
Build: produção (`bun run build`)

## Mudanças aplicadas

1. `src/lib/pmocChecklistPdf.ts` e `src/lib/pmocChecklistFullPdf.ts` agora
   carregam `jspdf` via `await import("jspdf")` somente quando o usuário
   clica para gerar a prévia/checklist completo. Tipagem mantida via
   `import type { jsPDF }`.
2. `src/components/admin/FrontendErrorsPanel.tsx` carrega `jspdf` +
   `jspdf-autotable` apenas dentro do handler `exportPdf()`.
3. `html2canvas` é dependência transitiva de `jspdf`, portanto também
   passou a ser lazy automaticamente (chunk separado).
4. `src/App.tsx` deixou de importar `BAIRRO_SERVICOS` e de gerar 672 rotas
   estáticas. Agora há uma única rota wildcard `/local/:slug` que
   carrega `BairroServicoPage` via `React.lazy`. O dataset
   `BAIRRO_SERVICOS` é resolvido dentro do próprio chunk de
   `BairroServicoPage` (usando `useParams`).

## Comparativo de bundle (chunks principais)

| Chunk                           | Antes      | Depois     | Δ          |
| ------------------------------- | ---------- | ---------- | ---------- |
| `index-*.js` (entry)            | 443 KB     | 397 KB     | **−46 KB** (−10%) |
| `jspdf.es.min-*.js`             | dentro do entry / chunks admin | 416 KB **lazy** | sai do caminho crítico |
| `jspdf.plugin.autotable-*.js`   | acoplado   | 31 KB **lazy** | idem |
| `html2canvas.esm-*.js`          | acoplado   | 201 KB **lazy** | idem |
| `BairroServicoPage-*.js` (novo) | —          | 16 KB **lazy** | só baixa em `/local/:slug` |
| Total `dist/assets/`            | ~5.0 MB    | ~5.0 MB    | — (mesmos bytes, melhor distribuídos) |

## Impacto esperado em CWV (primeira visita /)

| Métrica                  | Antes (estimado) | Depois (estimado) | Observação |
| ------------------------ | ---------------- | ----------------- | ---------- |
| Requests críticos JS     | entry + vendor-react + vendor-supabase + vendor-ui + vendor-query | mesmos 5 chunks | sem requests extras na home |
| JS baixado até TTI       | ~1.5 MB          | ~1.4 MB           | −46 KB do entry + ~616 KB que **não** entram mais (jspdf+html2canvas só sob ação do usuário) |
| LCP (mobile 4G simulado) | dependente do hero | sem alteração visual; pequeno ganho por entry menor | LCP é dominado pelo HTML/CSS/hero — agora com menos JS competindo pela main thread |
| TTFB                     | inalterado       | inalterado        | depende do edge / hosting (Lovable CDN) |
| TBT / FID                | dominado pelo entry | **menor** | parse/eval do entry reduzido em 10% |

Validação local: `bun run build` finalizou em 28.64 s, health-check ✅,
snapshot salvo em `.lovable/last-good-build`. `grep` confirma que
`index-*.js` e `vendor-*.js` **não** contêm mais referências a
`jspdf`/`html2canvas` — ambos viraram chunks independentes carregados
sob demanda.

## Próximos gargalos (priorizados)

1. **`vendor-react` 665 KB** — inclui react-router e scheduler. Maior
   chunk crítico. Próximos passos: avaliar `react-router` 7 (tree-
   shakeável) ou mover para preact-compat em rotas estáticas.
2. **`BarChart` (recharts) 374 KB** — usado apenas no admin
   (`WebVitalsPanel`, `FrontendErrorsPanel`). Garantir que nenhuma rota
   pública importe recharts (já está em chunk separado, mas convém
   travar via regra de lint).
3. **`index` 397 KB** — ainda inclui dados estáticos pesados (`pillarServices`,
   `tecnicosCombos`, `brandCityCatalog`). Próxima rodada: mover para
   `import()` por rota pública ou para JSON consumido sob demanda.
4. **`vendor-supabase` 173 KB** — usado em login/admin. Avaliar lazy
   nas rotas públicas que não tocam Supabase (homepage estática).
5. **`vendor-ui` 185 KB** — Radix + lucide. Reduzir lucide via imports
   nominais por arquivo (já em uso) e checar componentes Radix não
   utilizados.

## Como validar em produção

1. Abra a homepage no devtools → Network → JS. Confirme que
   `jspdf*`, `jspdf-autotable*`, `html2canvas*` e `BairroServicoPage*`
   **não** aparecem.
2. Navegue para `/admin/erros-frontend` e clique em *Exportar PDF* —
   `jspdf*` deve ser baixado neste momento.
3. Navegue para `/local/eletricista-batel-curitiba` — `BairroServicoPage*`
   deve ser baixado neste momento.
4. Compare Lighthouse mobile *Performance* antes/depois (preset
   `lighthouserc.json`) — esperado: ganho de 3 a 6 pontos por redução de
   TBT.