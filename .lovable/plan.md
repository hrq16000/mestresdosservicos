# Plano de execução

Trabalho grande dividido em 6 fases entregáveis. Cada fase é independente e pode ser revisada antes da próxima.

## Fase 1 — Marcas por nicho + páginas de marca

1. Criar `src/data/brandsByNiche.ts` mapeando cada nicho às marcas reais:
   - `eletrica`, `hidraulica`, `pintura`, `cftv`, `seguranca`, `marido-aluguel`, `informatica`, `eletronicos`.
2. Atualizar `LocalBusinessSchema` para aceitar `niche?: NicheKey` e gerar `brand` + `makesOffer` filtrados (mantém DEFAULT_BRANDS como fallback).
3. Repassar `niche` em `ServicePageTemplate`, `LocationPageTemplate`, `EquipmentPageTemplate`.
4. Criar template `BrandCityPageTemplate` (autoridade + CTA WhatsApp + Brand schema + LocalBusiness).
5. Gerar 12 páginas iniciais: Samsung, LG, Brastemp, Consul, Apple, Dell, Intelbras, Hikvision, TP-Link, Bosch, Suvinil, Makita — cada uma em Curitiba e Pinhais (`/marca/<brand>-<cidade>`).
6. Adicionar rotas e entradas em `sitemap-services.xml` (ou novo `sitemap-marcas.xml`).

## Fase 2 — Interfonia e Alarmes locais (silos próprios)

1. Criar `/interfonia` e `/alarmes` (hubs nacionais) se ainda não existirem como páginas independentes do CFTV.
2. Páginas por cidade: `/interfonia-curitiba`, `/interfonia-sao-jose-dos-pinhais`, `/interfonia-pinhais`, `/interfonia-colombo`, `/interfonia-araucaria`, `/interfonia-campo-largo` (e mesmas 6 para `alarmes`).
3. Internal linking bidirecional: hub nicho ↔ cada cidade ↔ CFTV (relacionado, não pai).
4. Adicionar ao sitemap.

## Fase 3 — Schemas avançados

1. `LocationPageTemplate`: injetar `LocalBusinessSchema` com `niche` agregado, garantindo cobertura para SJP/Pinhais/Colombo/Araucária/Campo Largo (não só capital).
2. FAQ schema nas seções existentes (`HomeFAQ`, `FAQPageTemplate`, blocos em `ServiceLocationPageTemplate`).
3. FAQ schema nos bairros nobres: Batel, Ecoville, Água Verde, Alto da Glória, Cabral, Juvevê (3 perguntas mínimo cada, foco em "marca + conserto" e "atendimento emergência").
4. `Review` individual ao lado do `aggregateRating` em páginas com depoimentos reais (`Testimonials.tsx`).
5. Bloco "Credenciais por marca" reutilizável em `ServicePageTemplate` quando `niche` tiver marcas.

## Fase 4 — FAQ por serviço+cidade (marca + conserto + emergência)

1. Gerador `getServiceCityFaqs(service, city)` em `src/data/serviceCityFaqs.ts` retornando 4–6 perguntas dinâmicas:
   - "Vocês atendem [marca] em [cidade]?"
   - "Atendimento de emergência 24h em [cidade]?"
   - "Quanto custa conserto de [marca] em [cidade]?"
2. Renderizar em `ServiceLocationPageTemplate` + `BairroServicoPage` com FAQPage JSON-LD.

## Fase 5 — Lazy-load do WhatsAppQuizDialog

1. Em `GlobalWhatsAppQuizInterceptor` (e qualquer outro consumidor) trocar import direto por `React.lazy` + `Suspense` com fallback null.
2. Pré-carregar (`import()`) no primeiro `pointerdown`/`focus` em CTA WhatsApp, não no mount inicial.
3. Manter estado de cidade/bairro fora do componente lazy (já está em hook/`userLocation`), garantindo nada trava se chunk demorar.

## Fase 6 — Validação

1. Atualizar `scripts/validate-schemas.ts` para incluir `Brand` e `makesOffer`.
2. Adicionar testes em `src/test/schemas.test.ts` para:
   - cada nicho gera marcas filtradas (não duplicadas);
   - Brand schema válido;
   - FAQPage por bairro nobre tem ≥3 entries;
   - LocationPage emite LocalBusiness para todas as 6 cidades.
3. Rodar `bunx tsx scripts/validate-schemas.ts` + `bunx vitest run`.
4. Spot-check no Google Rich Results Test em 3 URLs (relatório textual no final).

## Bug colateral observado

Runtime error "Failed to fetch dynamically imported module HomeFAQ.tsx" — vou abrir o arquivo na Fase 3 (FAQ schema) e corrigir junto.

## Detalhes técnicos

- Todas as marcas como `Brand` schema com `name` + `url` (link interno para `/marca/<brand>-<cidade>` quando existir).
- `BrandCityPageTemplate` reutiliza `LocalBusinessSchema` passando `brands={[brand]}` para focar autoridade na marca daquela página.
- `LocationPageTemplate` recebe novo prop opcional `niches?: NicheKey[]` para concatenar marcas de múltiplos nichos no LocalBusiness daquela cidade.
- Lazy quiz: `const WhatsAppQuizDialog = lazy(() => import("@/components/WhatsAppQuizDialog"))`; warmup via `onPointerEnter` no botão flutuante.
- Sem mudanças em `supabase/integrations` ou business logic — só presentation/SEO.

## Entregáveis por fase

| Fase | Arquivos novos (aprox.) | Arquivos editados (aprox.) |
|------|-------------------------|----------------------------|
| 1    | 3 + 24 páginas marca    | 4                          |
| 2    | 14 páginas              | 3 (rotas, sitemap, CFTV)   |
| 3    | 1 (faqs bairros)        | 6                          |
| 4    | 1 (gerador)             | 2                          |
| 5    | 0                       | 2                          |
| 6    | 0                       | 2 (testes/scripts)         |

Confirma para eu iniciar pela Fase 1, ou prefere outra ordem / escopo reduzido?
