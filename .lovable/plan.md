## Escopo

Você pediu 10 itens grandes em um único turno (admin de avaliações, moderação, FAQ por bairro, páginas por serviço, validação de imagens reais + ImageObject, FAQPage em SSD/videogame-bairro, sitemap automático + GSC, tracking de eventos, relatórios GA, cache por rota). Implementar tudo de uma vez em uma resposta resultaria em 25+ arquivos novos/editados, alto risco de regressões e difícil revisão. Vou propor uma execução em fases priorizadas.

## Fase 1 — Moderação de avaliações (alta prioridade, base para o resto)

1. **Migration**: garantir colunas em `construction_reviews` (já existem `is_approved`, `is_published`, `is_blocked`, `report_count`) e adicionar índice por `(categoria_slug, bairro_slug, is_approved, is_published)` para cache/listagem.
2. **Página admin** `/admin/avaliacoes` (`src/pages/admin/AdminReviews.tsx`):
   - Filtros: status (pendente/aprovado/bloqueado), categoria, bairro, cidade, busca por texto.
   - Ações: aprovar, despublicar, bloquear, editar texto e rating, excluir.
   - Paginação 50 por página.
3. **Schema público**: ajustar geração de `AggregateRating`/`Review` JSON-LD para incluir somente `is_approved=true AND is_published=true AND is_blocked=false`.
4. Link no menu do `/admin`.

## Fase 2 — FAQ por bairro + páginas dedicadas por serviço

1. Adicionar bloco `<FAQBairro>` reutilizável nas páginas de bairro existentes (Curitiba/SJP/videogame), com 5–7 perguntas geradas a partir de `bairroServicos.ts` + `FAQPage` JSON-LD.
2. Criar rota dinâmica `/servicos/:slug` com detalhes do serviço, áreas atendidas (lista de bairros), links internos para `/servicos/:slug/:bairro`, CTA WhatsApp + quiz contextual.

## Fase 3 — FAQPage + ImageObject

1. `TrocaHDSSDConsole.tsx`: emitir `FAQPage` JSON-LD a partir do FAQ já existente.
2. `ConsertoVideoGameBairro.tsx`: emitir `FAQPage` JSON-LD.
3. **Validação de imagens reais**: script `scripts/validate-real-images.ts` que percorre páginas de videogame e falha se encontrar src de imagem gerada por IA (lista de prefixos conhecidos / pasta `src/assets/ai-*`). Para cada imagem real da galeria, emitir `ImageObject` com `contentUrl`, `license`, `creditText`, `width`, `height`.

## Fase 4 — Sitemap automático + GSC ping

1. Edge function `notify-search-console`:
   - Lê todos `public/sitemap-*.xml`, regenera `sitemap-index.xml` com `lastmod` atualizado.
   - Faz ping em `https://www.google.com/ping?sitemap=...` e em `IndexNow` (já existe `INDEXNOW_KEY`).
2. Cron diário via `pg_cron` + gatilho manual no `/admin/indexacao`.

## Fase 5 — Tracking de conversões + relatórios GA

1. Helper `src/lib/analytics.ts` com `trackEvent(name, params)` enviando para `gtag` (GA4) e gravando em nova tabela `conversion_events` (event_name, route, bairro, servico, value).
2. Disparar nos pontos: quiz concluído, clique WhatsApp (todos os entry points), clique em telefone (`tel:`).
3. Painel `/admin/conversoes`: gráficos por bairro/serviço/dia (recharts), filtros 7/30/90 dias.

## Fase 6 — Cache de avaliações por rota

1. `src/lib/reviewsCache.ts`: cache em memória + `localStorage` com TTL 10 min, chave `${categoria}:${bairro}`.
2. Hook `useReviews(categoria, bairro)` substitui chamadas diretas ao Supabase nas páginas de bairro/categoria.

## Detalhes técnicos

- Nenhuma alteração em `src/integrations/supabase/{client,types}.ts`.
- Migrations separadas por fase para facilitar rollback.
- RLS: `conversion_events` insert público (validação de tamanho), select admin-only.
- Todas as novas funções SECURITY DEFINER seguem o padrão já corrigido (revoke public + check `has_role`).

## Pergunta antes de começar

Vou executar **Fase 1 agora** (admin de avaliações + moderação no schema), já que é pré-requisito para o resto e cabe num turno seguro. Quando você aprovar e validar, sigo para Fase 2 e assim por diante.

Confirma que posso começar pela Fase 1?
