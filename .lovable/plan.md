## Escopo aprovado

### 1. Nova rota `/cidades-atendidas`
- `src/pages/CidadesAtendidas.tsx` com `<Helmet>` (title/desc/canonical/og:* + JSON-LD `ItemList` + `BreadcrumbList`).
- Busca por nome (input controlado) + chips (Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo).
- Para cada cidade: card com H2, parágrafo SEO único (300–400 chars com bairros-âncora, serviços-chave, gatilho local), faixa "a partir de R$ 99,99 / até 30 min", bloco custos (orçamento grátis × visita R$ 99,99 abatida 100%), CTA "Agendar via WhatsApp" linkando para a página da cidade existente.
- Reaproveita `src/data/cityProfiles.ts` quando disponível.
- Registrar rota em `src/App.tsx`. Adicionar `/cidades-atendidos` como redirect 301 lógico (Navigate).

### 2. Nova rota `/bairros-atendidos`
- `src/pages/BairrosAtendidos.tsx` com `<Helmet>` SEO + JSON-LD `ItemList`.
- Busca por nome + chips (Curitiba, SJP, Pinhais).
- Lista todos os bairros já cadastrados (varre `src/data/bairroServicos.ts`, `videogameBairros.ts`, `constructionBairros.ts` e o diretório `src/pages/bairros/`).
- Conforme decidido: reaproveita os bairros existentes sem gerar parágrafo SEO por bairro nesta página (apenas chip de cidade + nome + link). SEO da página vem da meta description, H1/H2, FAQ resumido e schema.
- Linka cada bairro para a página existente em `/bairros/<slug>` quando houver; senão para a página da cidade.

### 3. Padronização das 6 landings
- Novo componente compartilhado `src/components/CategoryPricingBlock.tsx` com: faixa "a partir de R$ 99,99 · até 30 min", bloco custos (orçamento grátis × visita R$ 99,99 com abatimento 100%), CTA "Agendar via WhatsApp" (dispara evento `mds-open-quiz`).
- Inserir em `Eletrica.tsx`, `Hidraulica.tsx`, `Pintura.tsx`, `MaridoDeAluguel.tsx`, `Informatica.tsx`, `CFTV.tsx` logo após o Hero, sem remover seções existentes.

### 4. Troca global do CTA "Chamar no WhatsApp" → "Agendar via WhatsApp"
- Arquivos atingidos: `Hero.tsx`, `WhatsAppCTAButton.tsx`, `PriceWhatsAppCTA.tsx`, `BrandCityPageTemplate.tsx`, `SiloLocalTemplate.tsx`, `HidraulicaLocal.tsx`, `InterfonesLocal.tsx`, `TecnicosBairro.tsx`, `AssistenciaPremium.tsx`.
- Exceções (mantêm texto curto): `WhatsAppFloat.tsx` e `MobileStickyCTA.tsx` continuam com label compacto ("WhatsApp" + ícone) — confirmado pelo usuário.
- Fluxo de clique e tracking inalterados.

### 5. E2E
- Em `e2e/triagem-flow.spec.ts`, adicionar cenários: cada erro de upload (HEIC, tipo, tamanho, quantidade) e o erro de envio retornam ao passo correto também no fast path `1 → 3 → 4`.
- Em `e2e/quiz-awareness.spec.ts`, validar label "Agendar via WhatsApp" presente no Hero e nas landings padronizadas.

### 6. SEO operacional
- Adicionar `/cidades-atendidas` e `/bairros-atendidos` ao `src/seo/routesManifest.ts` e ao sitemap apropriado (`public/sitemap-locations.xml` ou novo bloco no `sitemap-index.xml`, dependendo do que já existe).
- Atualizar `public/llms.txt` com as duas novas rotas.

## Detalhes técnicos
- Sem alteração de banco. Sem nova dependência.
- Todos os textos PT-BR; código/identificadores em inglês.
- CTAs continuam emitindo `window.dispatchEvent(new CustomEvent("mds-open-quiz"))` para abrir o `WhatsAppQuizDialog`.
- Acessibilidade: chips com `role="tab"`/`aria-pressed`, input com `<label>` visível, foco visível com `focus-visible:ring`.

## Fora do escopo (não tocar agora)
- Geração de parágrafo SEO por bairro individual (decisão pendente do usuário; lista já fica útil sem isso).
- Mudança do texto do botão flutuante e do mobile sticky.
- Qualquer alteração no banco, no fluxo do `TriagemFlow` ou no template da mensagem.
