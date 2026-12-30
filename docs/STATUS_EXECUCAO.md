# Status de execução

## 2026-12-29 — redução de telemetria de bots

- **Feito:** rastreadores conhecidos deixaram de gerar registros de localização, métricas de desempenho, funil, cookies e eventos B2B no cliente. O banco também rejeita bots nas tabelas que guardam `user_agent`.
- **Limpeza:** removidos 123.072 registros de `location_consent_log`, 2.506 de `web_vitals` e 7 de `consent_preferences`. Registros de visitantes comuns, leads, ordens e demais dados foram preservados.
- **Validação:** 670 testes passando; build OK; tentativas controladas com Googlebot foram recusadas pelo banco sem criar registros; as três restrições estão validadas.
- **Pendente:** o PostgreSQL ainda precisa processar as linhas removidas para liberar espaço físico; a exclusão reduz a carga lógica imediatamente, mas não garante redução imediata do armazenamento alocado.
- **Bloqueado:** nenhum. Nenhuma publicação ou alteração de infraestrutura foi feita nesta rodada.

## 2026-12-30 — briefing comercial 31/12/2026 (Parte 1)

- **Feito — motor de fixações:** `src/lib/installationQuote.ts` versionado como
  `mds-fixacoes-2026-12-31-v1`. Frações de 20 min com **meia fração de R$ 50,00
  para excedente de 1 a 9 min** e fração inteira para 10 a 19 min. Testes em
  `scripts/installation-quote.node-test.mjs` cobrem 1/19/20/21/29/30/40/41/49/
  50/60/90 min e a ordem meia fração < fração inteira.
- **Feito — mínimos por cidade:** criada `src/config/cityMinimums.ts` (Colombo
  R$ 500, Piraquara R$ 300, sem emergência nas duas; fora do horário R$ 500 +
  condição de insumos). Consumida pelo `/orcamento-quiz` (cálculo + aviso visível
  + linha na mensagem de WhatsApp) e por `LocationPageTemplate` (faixa no topo
  das páginas de cidade).
- **Feito — Piraquara no funil:** adicionada a `CITIES` em
  `src/pages/OrcamentoQuiz.tsx` e a `CIDADES_PROPRIAS` em
  `src/components/WhatsAppQuizDialog.tsx`.
- **Feito — catálogo:** guarda-roupa/armário a R$ 200 por 2 portas por vão e por
  porta de correr; gaveta sem corrediça R$ 50,00/unidade e com corrediça
  R$ 100,00/unidade; módulos de cozinha (individual R$ 250, térreo acima de 2
  módulos R$ 200, aéreo R$ 250 a cada 2 portas, gaveta/nicho R$ 100/vão);
  fechadura eletrônica de R$ 249,99 para **R$ 300,00 somente mão de obra**.
- **Feito — suporte de TV:** separados "instalar o suporte na parede" e
  "colocar a TV no suporte" (mínimo 10% do valor da TV, com opção explícita de
  o cliente fazer por conta própria).
- **Feito — chaveiro:** `pillarServices.ts` (fechaduras), `Fechaduras.tsx`,
  `tecnicosCategories.ts`, `Guincho.tsx` e `AjudaUrgente.tsx` reescritos para o
  modelo de parceria (~R$ 500, sem 24h, sem emergência em fechaduras). Rotas
  `/chaveiro` (redirect 301) e `/fechaduras` preservadas.
- **Feito — avaliações:** `aggregateRating` removido de 28 arquivos (HTML e
  JSON-LD), incluindo `ServicePageTemplate`, `LocalBusinessSchema`,
  `TVRepairSchema`, `Testimonials`, `Index` e `routesManifest`. Os testes de
  schema agora **exigem a ausência** da nota agregada.
- **Feito — copy de 30 para 20 min:** `routesManifest`, `BairroServicoPage`,
  `HomeServicesQuickCTA`, `FAQMaridoAluguel`, `serviceStartingCopy`
  (montagem) e `mem/legal/politica-visita-tecnica.md`.
- **Feito — documentação:** `docs/operacao/marido-de-aluguel-precos-condicoes.md`
  enriquecido com a seção 9 (briefing 31/12/2026); memória do projeto atualizada.
- **Ajuste de gate:** `scripts/check-catalog-parity.mjs` passou a aceitar o
  sufixo `/unidade` para adicionais por peça (gaveta R$ 50,00), que nunca são
  vendidos sozinhos. A regra de mínimo para serviços isolados permanece.
- **Feito — confirmação de cozinha (30/12/2026):** exatamente 2 módulos custam
  R$ 250 por módulo (R$ 500 pelos dois); catálogo e documento operacional atualizados.
- **Pendente:** valor da TV não informada segue sem piso definido.
- **Bloqueado:** nenhum. Nenhuma alteração de backend, migrations,
  `supabase/functions`, segredos ou infraestrutura foi feita.
