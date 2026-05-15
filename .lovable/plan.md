# Plano agressivo de SEO orgânico — Mestre dos Serviços

Objetivo: disputar a 1ª posição no Google em Curitiba e RM (e expandir a capitais) para os termos que GBA, Fortaleza Serviços, Marido de Aluguel SP, Habitissimo, GetNinjas e Triider dominam hoje. Plano em 5 frentes paralelas, com prioridade do que mais move ranking primeiro.

## 1. Auditoria competitiva (base de tudo)

Análise via Semrush dos concorrentes top:

- gba.com.br, fortaleza-servicos.com.br, maridodealuguel.com (SP), habitissimo.com.br, getninjas.com.br, triider.com.br, ondeconsertar.com.br
- Extrair: top 25 keywords orgânicas, top pages, gaps de keywords vs nosso domínio, padrão de title/H1, profundidade de conteúdo, schema usado.
- Saída: planilha de **gap keywords** (o que eles rankeiam e nós não) priorizada por volume × dificuldade × intenção comercial.

## 2. Enriquecimento de conteúdo (todas as páginas)

Padrão obrigatório para cada página de serviço, cidade, bairro e categoria:

```text
[H1 com keyword principal + cidade]
[Intro 250–400 palavras: contexto local, dor, prova de autoridade]
[Bloco de preços "a partir de R$ 99,99" + tabela]
[Como funciona — 4 passos com schema HowTo]
[O que está incluso / não incluso]
[Bairros atendidos — links internos crawláveis]
[Casos reais / depoimentos com bairro + serviço (E-E-A-T)]
[FAQ 8–12 perguntas com schema FAQPage]
[CTA WhatsApp + Quiz + Orçamento]
[Cross-link para serviços relacionados e cidades vizinhas]
[Schema: LocalBusiness + Service + BreadcrumbList + FAQPage + AggregateRating]
```

Páginas a enriquecer (55 rotas hoje):

- **Serviços-pilar**: Marido de Aluguel, Elétrica, Hidráulica, Pintura, Drywall, Ar-condicionado, Fechaduras, Montagem de móveis, Assistência técnica, Eletrodomésticos, CFTV, Alarmes, Interfonia, Pasta térmica.
- **Cidades**: Curitiba, SJP, Pinhais, Colombo, Araucária, Campo Largo, Piraquara + 27 capitais (CapitalPage).
- **Bairros**: usar `bairroServicos.ts` para gerar página única por bairro × serviço (silo local).
- **Marca × cidade**: `BrandCityPageTemplate` para "assistência [marca] em [cidade]".

## 3. Arquitetura de silo local (escala massiva de URLs)

```text
/                              → home, hub nacional
/[cidade]                      → hub da cidade (já existe)
/[cidade]/[servico]            → NOVO: serviço × cidade
/[cidade]/[servico]/[bairro]   → NOVO: serviço × cidade × bairro
/servicos/[servico]            → pilar nacional do serviço
/tecnicos/[categoria]/[bairro] → já existe, padronizar
/marca/[marca]/[cidade]        → já existe
```

Cada nível faz link para o nível acima e abaixo + 3 vizinhos (breadcrumb + sidebar de bairros). Estimativa: 7 cidades × 14 serviços × ~15 bairros relevantes = ~1.500 URLs de cauda longa, todas com conteúdo único gerado a partir de templates + dados locais (não duplicado).

## 4. SEO técnico

- **Sitemap dinâmico** em `scripts/generate-sitemap.ts` cobrindo todas as rotas dinâmicas (cidade, bairro, marca, capital, blog).
- **Canonical** auto-referencial por rota via `react-helmet-async`.
- **Schema.org** em todas as páginas: `LocalBusiness` com `areaServed` por cidade, `Service` com `priceRange`, `FAQPage`, `BreadcrumbList`, `Review`/`AggregateRating` (a partir dos depoimentos), `HowTo` no "como funciona".
- **Core Web Vitals**: lazy-load imagens, preconnect ao Supabase, `font-display: swap`, code-split das páginas pesadas (já parcial).
- **Internal linking**: componente `RelatedHubsSection` em todas as páginas + footer com top 20 cidades/bairros.
- **robots.txt** liberando tudo exceto `/admin`, `/auth`, `/social-debug`.
- Verificação Google Search Console + envio do sitemap.

## 5. Conteúdo editorial (Blog) — ataque a long-tail

Pauta inicial de 30 artigos baseada nas perguntas que aparecem no "People also ask" dos concorrentes:

- "Quanto custa trocar uma fechadura em Curitiba em 2026"
- "Como saber se preciso trocar disjuntor ou só resetar"
- "Vazamento na parede: como identificar sem quebrar tudo"
- "Ar-condicionado pingando água: 7 causas e quando chamar técnico"
- "Drywall vs alvenaria: prós, contras e preço por m² em Curitiba"
- "Montagem de cozinha planejada: o que o montador precisa receber pronto"
- ... (lista completa gerada após Semrush)

Cada artigo: 1.200–1.800 palavras, schema `Article`, autor real, imagem original, CTA contextual para o serviço relacionado, links internos para bairro + serviço.

## Roadmap de execução (ordem que eu sigo se aprovar)

1. **Sprint 1 — Base técnica** (1 etapa)
  - Sitemap dinâmico completo + robots + canonicals em todas as rotas
  - Schema LocalBusiness/Service/FAQ em todos os templates
  - Auditoria Semrush dos 7 concorrentes → planilha de gaps
2. **Sprint 2 — Enriquecimento dos pilares** (1 etapa)
  - Reescrever as 14 páginas-pilar de serviço com o padrão da seção 2
  - Adicionar HowTo, AggregateRating, "incluso/não incluso", tabela de preços
3. **Sprint 3 — Silo cidade × serviço** (1 etapa)
  - Criar rota `/[cidade]/[servico]` com template enriquecido por dados locais
  - Gerar conteúdo único por combinação (intro local + FAQ local + bairros)
4. **Sprint 4 — Silo bairro** (1 etapa)
  - Rota `/[cidade]/[servico]/[bairro]` cobrindo top bairros por cidade
  - Cross-links e breadcrumbs
5. **Sprint 5 — Blog editorial** (contínuo)
  - Primeiros 10 artigos de maior volume
  - Fluxo de publicação semanal

## Perguntas antes de começar

1. **Escopo geográfico inicial**: foco só em Curitiba+RM (mais profundo) ou já abrir as 27 capitais com conteúdo enxuto desde o sprint 1?  Foca em Curitiba, em seguida prepare um plano pra Já pode abrir pra 27 capitais. Com conteúdos extremamente ricos 
2. **Geração de conteúdo dos silos**: posso usar Lovable AI (Gemini 2.5 Pro) para gerar as ~1.500 variações únicas a partir de templates + dados locais, ou prefere conteúdo 100% escrito à mão (mais lento, menos URLs)? Pode gerar as 1500 variações únicas ricos Apartir do template.
3. **Search Console**: tenho permissão para verificar o domínio [www.mestredosservicos.com.br](http://www.mestredosservicos.com.br) via meta-tag e enviar o sitemap automaticamente? Já foi verificado!  Mas qualquer coisa vejo isso depois.
4. **Blog**: começo já no Sprint 1 em paralelo, ou só depois dos pilares? 1 por 1. Pra ser bem feito. 