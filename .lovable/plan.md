# Plano: Dominar "Facilities", Predial, Condomínios e Imobiliárias em Curitiba e RMC

Objetivo: superar concorrentes locais (ex.: Fortaleza Facilities) e nacionais, ocupando o espaço B2B + alto padrão que hoje está vago em Curitiba, mantendo o posicionamento de preço transparente (a partir de R$ 99,99 / até 30 min) e ampliando para contratos recorrentes e garantias estendidas (1, 5, 15 e 30 anos conforme serviço).

---

## 1. Arquitetura de páginas (todas interligadas via FacilitiesNav, breadcrumbs e RelatedHubs)

### 1.1 Hub pilar
- `/facilities` — Pilar B2B "Facilities, Manutenção Predial e Gestão de Serviços em Curitiba e RMC"
  - Schemas: `Service` + `LocalBusiness` + `FAQPage` + `BreadcrumbList` + `OfferCatalog`
  - Blocos: Hero B2B, diferenciais (SLA, CNPJ, NF, contrato mensal, equipe própria + parceiros homologados), catálogo de serviços (hard + soft), garantias (1/5/15/30 anos por serviço), segmentos atendidos (condomínios, imobiliárias, escritórios, clínicas, lojas, indústrias leves), formulário B2B (HubQuoteForm) + WhatsApp dedicado, cases, FAQ B2B, FacilitiesNav

### 1.2 Subpáginas de segmento (públicos-alvo)
- `/facilities/condominios` — Síndicos e administradoras: PMOC, manutenção preventiva mensal, plantão 24h, laudos
- `/facilities/imobiliarias` — Vistoria de entrada/saída, reparos pré-locação, laudo fotográfico, SLA para chave na mão
- `/facilities/empresas` — Escritórios, lojas, clínicas: manutenção corretiva e preventiva
- `/facilities/alto-padrao` — Residências e coberturas alto padrão: garantias estendidas, profissionais selecionados, sigilo

### 1.3 Subpáginas de serviço B2B (long-tail alto CPC)
- `/facilities/manutencao-predial-curitiba`
- `/facilities/zeladoria-predial-curitiba`
- `/facilities/manutencao-preventiva-predial`
- `/facilities/plantao-24h-predial`
- `/facilities/pmoc-curitiba` (PMOC ar-condicionado — exigência legal)
- `/facilities/laudos-tecnicos` (NR-10, NR-13, SPDA, elétrica)
- `/facilities/hard-services` (elétrica predial, hidráulica predial, ar-condicionado, gerador)
- `/facilities/soft-services` (limpeza técnica, jardinagem, portaria, controle de pragas)

### 1.4 Garantias estendidas (página institucional + selos nas categorias)
- `/garantias` — Tabela visual: 1 ano (reparos rápidos), 5 anos (instalações elétricas/hidráulicas novas), 15 anos (impermeabilização/reforma estrutural conforme NBR 15575), 30 anos (estrutura/fundação parceiros de engenharia)
- Selo `GarantiaBadge` reaproveitável nas páginas de serviço

### 1.5 Conteúdo (Blog — topo de funil, baixa KD)
- "O que é uma empresa de facilities e quando contratar" (6,5k/mês)
- "Hard vs Soft Services na gestão predial"
- "Quanto custa terceirizar manutenção predial em Curitiba"
- "Checklist de manutenção predial preventiva mensal" (download PDF — lead magnet)
- "PMOC, NR-10 e NR-13: o que síndicos e gestores precisam saber"
- "Garantia de obra pela NBR 15575: 1, 5 e 5+ anos explicados"
- "Como escolher empresa de facilities para condomínio em Curitiba"

---

## 2. Interligação (navegação fácil entre tudo)

- Expandir `FacilitiesNav.tsx` para incluir hubs B2B (Condomínios, Imobiliárias, Alto Padrão, Garantias) além dos serviços técnicos
- Inserir `FacilitiesNav` em: Home, Serviços, Preços, Cidades, Bairros, todas páginas de categoria (Elétrica, Hidráulica, Pintura, etc.), Blog index, Contato
- Adicionar entrada **Facilities** no `MACRO_NAV` do Header (dropdown com 4 segmentos + 4 serviços top)
- Breadcrumbs em todas as novas rotas
- `RelatedHubsSection`: cada página de serviço linka para o equivalente B2B em `/facilities/*`
- Footer: nova coluna "Para Empresas" com Condomínios, Imobiliárias, Alto Padrão, Garantias, Facilities

---

## 3. SEO agressivo

### Técnico
- Adicionar todas rotas novas ao `routesManifest.ts` para prerender SSG
- Sitemap dedicado `sitemap-facilities.xml` + entry no `sitemap-index.xml`
- `llms.txt` atualizado com seção Facilities/B2B
- `Service` schemas com `serviceType: "Facility Management"` + `audience: BusinessAudience`
- `LocalBusiness` em cada subpágina com `areaServed` por cidade
- `Offer` com `priceSpecification` (R$ 99,99 até 30 min + visita + serviço)
- `AggregateRating` reaproveitando reviews reais

### Conteúdo
- Cada subpágina B2B: H1 com palavra-chave exata, 800–1500 palavras, FAQ rica, tabela de preços indicativa, CTAs WhatsApp + formulário B2B, prova social (cases, logos de administradoras parceiras)
- Glossário técnico inline (PMOC, SLA, NR-10, NBR 15575) — ganha featured snippets
- Internal linking denso: cada subpágina linka para 4–8 páginas correlatas

### Competitivos
- Diferenciais explícitos vs Fortaleza/G4S/Brasanitas: preço transparente publicado, WhatsApp em minutos, sem fidelidade obrigatória, equipe técnica multidisciplinar, garantias estendidas documentadas, atendimento avulso ou recorrente

---

## 4. Componentes novos a criar

- `src/components/B2BHero.tsx` — Hero B2B com form rápido (nome, empresa, CNPJ opcional, tipo de imóvel, serviço, WhatsApp)
- `src/components/GarantiaBadge.tsx` — Selo de garantia (1/5/15/30 anos) reaproveitável
- `src/components/SegmentoCard.tsx` — Card de segmento (condomínio/imobiliária/empresa/alto padrão)
- `src/components/FacilitiesServiceMatrix.tsx` — Matriz Hard × Soft services com links
- `src/components/CasosB2B.tsx` — Prova social B2B (cases anônimos: "Condomínio em Batel — 120 unidades")
- Expansão do `FacilitiesNav.tsx` para 16+ destinos com filtro por contexto

---

## 5. Política comercial e copy (conforme briefing)

- Preço base sempre exposto: **"A partir de R$ 99,99 por até 30 minutos"**
- Para visita técnica: **"Mínimo da visita R$ 99,99 + valor do serviço executado"** (com link para `/termos-orcamento`)
- Garantias por categoria publicadas em tabela (transparência = conversão B2B)
- Contratos recorrentes mensais: condomínios/imobiliárias com SLA e plantão

---

## 6. Entrega faseada

**Fase 1 (este PR):** `/facilities` pilar + `/facilities/condominios` + `/facilities/imobiliarias` + `/facilities/alto-padrao` + `/garantias` + `GarantiaBadge` + expansão `FacilitiesNav` + entrada no Header + footer "Para Empresas" + 2 artigos seed do blog + sitemap + llms.txt + routesManifest.

**Fase 2:** 4 subpáginas de serviço B2B (manutenção predial, zeladoria, PMOC, plantão 24h) + matriz Hard/Soft.

**Fase 3:** 5 artigos restantes + lead magnet PDF + cases B2B + selos garantia em todas categorias existentes.

---

## Dúvidas antes de codar (responda o que achar relevante; sigo com defaults nas demais)

1. **Telefone/WhatsApp dedicado B2B** — uso o mesmo (41) 9 9745-2053 ou você tem um número/ramal separado para condomínios/imobiliárias?
2. **Cases reais** — posso usar cases anonimizados (bairro + tipo, ex.: "Condomínio no Batel, 120 un.") ou prefere deixar genérico até termos autorização nominal?
3. **Garantias 15/30 anos** — confirma que oferece (impermeabilização NBR 15575 / estrutura via parceiros de engenharia)? Se não, restrinjo a 1, 3 e 5 anos para evitar risco de CDC.
4. **Lead magnet** (Checklist PDF) — gero um PDF agora ou deixo só o CTA "baixe o checklist" com captura de e-mail para Fase 3?