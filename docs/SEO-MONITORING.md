# Monitoramento SEO — Mestre dos Serviços

## 1. Pré-renderização SEO (SSG-lite)

Implementado via `vite-plugin-seo-prerender.ts` (hook `closeBundle`):

- Para cada rota listada em `src/seo/routesManifest.ts` o plugin gera
  `dist/<rota>/index.html` com `<title>`, `<meta description>`, canonical,
  Open Graph, Twitter Card e blocos `application/ld+json`
  (`Article`, `FAQPage`, `BreadcrumbList`, `LocalBusiness`, `Service`).
- O bundle JS continua sendo o mesmo SPA — não há SSR runtime, então
  todos os componentes existentes seguem funcionando sem mudanças.
- Crawlers (Googlebot, Bingbot, Discovery, Twitter/Meta, LinkedIn) recebem
  o HTML completo no primeiro byte, sem depender de execução de JS.

Rotas pré-renderizadas atualmente (~30):

- `/` (home), `/eletrica`, `/hidraulica`, `/pintura`, `/marido-de-aluguel`,
  `/informatica`, `/cftv`, `/assistencia-tecnica`, `/assistencia-premium`,
  `/montagem-moveis`, `/precos`, `/tecnicos`, `/blog`, `/contato`
- Todos os 18 artigos `/blog/<slug>` com `Article` + `FAQPage` schemas

Para incluir mais rotas: edite `src/seo/routesManifest.ts` e adicione um
objeto à lista. O plugin roda automaticamente em `vite build`.

## 2. Sitemaps

- `public/sitemap-index.xml` agrupa todos os sitemaps por hub
- Sitemaps por hub: `sitemap-services.xml`, `sitemap-locations.xml`,
  `sitemap-neighborhoods.xml`, `sitemap-premium.xml`, `sitemap-tecnicos.xml`,
  `sitemap-eletronicos.xml`, `sitemap-construcao.xml`, `sitemap-blog.xml`

## 3. Google Search Console — passo a passo

### 3.1 Reenviar sitemaps após cada deploy

1. Acesse https://search.google.com/search-console e selecione a
   propriedade `https://mestredosservicos.com.br`.
2. Menu lateral → **Sitemaps**.
3. No campo "Adicionar um novo sitemap" cole **apenas** `sitemap-index.xml`
   e clique em **Enviar**. (O index aponta para os 9 sitemaps por hub —
   não envie cada um separado, evita duplicação.)
4. Após 24-48h, valide o status "Sucesso" e o número de URLs descobertas.

### 3.2 Alertas de cobertura e Discover

1. Menu lateral → **Configurações** → **Preferências de e-mail**.
2. Marque:
   - "Problemas de cobertura do índice"
   - "Problemas de Core Web Vitals"
   - "Problemas de Resultados aprimorados" (Article, FAQ, LocalBusiness)
   - "Ações manuais" e "Problemas de segurança"
3. Salve. Os e-mails chegam no endereço da conta Google logada.

### 3.3 Monitorar Google Discover

1. Menu lateral → **Desempenho** → **Discover**.
   (A aba só aparece quando a propriedade já recebeu impressões no Discover.)
2. Use os filtros de data para acompanhar evolução semanal.
3. Boas práticas que aumentam elegibilidade no Discover:
   - Imagens grandes (≥1200×800) referenciadas no `og:image` e
     no `Article.image` — já implementado para os 18 artigos.
   - `max-image-preview:large` no `<meta name="robots">` — já presente.
   - Conteúdo recente e datas válidas (`datePublished`/`dateModified`).

### 3.4 Validar resultados estruturados

- Rich Results Test: https://search.google.com/test/rich-results
- Cole uma URL pré-renderizada (ex.:
  `https://mestredosservicos.com.br/blog/conserto-placa-mae-notebook-curitiba`)
  e confirme que aparecem `Article`, `FAQ` e `Breadcrumbs` válidos.

### 3.5 Inspeção de URL após mudanças importantes

1. Top bar → cole a URL e tecle Enter.
2. Se o status for "URL não está no Google", clique em **Solicitar indexação**.
3. Use moderadamente — uso excessivo é limitado pelo Google.

## 4. Checklist pós-deploy (rápido)

- [ ] `view-source:` da home mostra `<title>`, `og:image`, JSON-LD
      `LocalBusiness` antes do bundle JS rodar.
- [ ] `view-source:` de `/blog/<slug>` mostra `Article` e `FAQPage` em JSON-LD.
- [ ] Sitemaps acessíveis em
      `https://mestredosservicos.com.br/sitemap-index.xml`.
- [ ] Search Console mostra os 9 sitemaps com status "Sucesso".
- [ ] Rich Results Test passa para 1 artigo + home.