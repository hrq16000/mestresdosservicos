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
- **Feito — briefing completo (Parte 2), 31/12/2026, retomada autorizada pelo proprietário:**
  - Frações: meia fração para excedente de 1 a 10 min, fração inteira de 11 a 19 min
    (30 min = R$ 149,99). Proprietário escolheu totais com final ,99.
  - `src/config/serviceMinimums.ts` (novo): piso efetivo = maior piso aplicável
    (rápido 99,99; elétrica não-rápida 300; emergência 500; cidade; fora do horário),
    cálculo de TV no suporte (piso 100; ≤43" 10%; >43" 30%) e diagnóstico de bancada
    em duas faixas (99,99 / 299,99). Testes em `src/test/serviceMinimums.test.ts`.
  - `/orcamento-quiz`: pergunta polegadas e valor da TV, valor do equipamento de
    bancada e tipo de serviço elétrico; mostra o mínimo aplicável e o aviso de fora
    do horário; esconde "Hoje / agora" em Colombo e Piraquara; mensagem cita a página
    de origem. **Corrigido defeito da Parte 1:** o piso da cidade era aplicado em
    centavos sobre valores em reais.
  - Elétrica no catálogo, em `pillarServices.ts` e em `serviceStartingCopy.ts`:
    149,99 por ponto; demais mínimo 300 (disjuntor incluído); emergência 500.
  - Diagnóstico "R$ 90" corrigido para R$ 99,99 em 16 arquivos; visita "até 30 min"
    para "até 20 min" em `osFlow.ts`, `/precos`, `/precos-e-politicas` e triagem.
  - `/termos-orcamento-pre-aprovado`: nova seção 9.1 com os mínimos, lida da fonte única.
  - Avaliações: removidas as notas/contagens visíveis que restavam (`WhyChooseUs`,
    `TrustBadges`, `Testimonials`, `ConstructionPageTemplate`, `BairroServicoPage`,
    `ServiceLocationPageTemplate`, props `aggregate` das páginas de TV/Wi-Fi).
  - Chaveiro: `tecnicosCategories.ts` sem abertura de porta/cópia/24h; depoimento de
    emergência de fechadura retirado; troca de fechadura simples "a partir de R$ 150".
- **Pendente (não inventado, aguarda o proprietário):** hidráulica e TI mantêm as
  tabelas atuais (ex.: "torneira R$ 90", "R$ 100/30 min" de informática nos termos);
  marco exato das 24 h do diagnóstico (solicitação × coleta); o modal de WhatsApp
  (`WhatsAppQuizDialog`) ainda não pergunta polegadas/valor — só o `/orcamento-quiz`.
- **Bloqueado:** nenhum. Nenhuma alteração de backend, migrations,
  `supabase/functions`, segredos ou infraestrutura foi feita.

## 2026-12-31 — Correção / Rodada 2

- **Feito / prévia:** base local `999fc17c7`, árvore inicial limpa. Cozinha térrea progressiva (1/2/3/4/5 = 250/500/700/900/1100), aéreo, vãos e corrediças em fonte única. Planejadas por projeto. Calculadora no modal e quiz. TI: tetos confirmados pelo proprietário R$ 299,99 / R$ 599,99; sessão avulsa até 2h e pacote fixo previamente combinado, sem meia fração de fixações. Diagnóstico simples até 24h após a coleta. Torneira/sifão 99,99; elétrica emergencial 500 preservada.
- **Feito / funil:** perguntas progressivas de tipo/tamanho, peso/idade, seguro/valor de novo; classificação de diagnóstico e TV com revisão. Idade não cria depreciação automática. Origem da abertura incluída na mensagem e descrição existentes, sem parâmetros privados. Aviso obrigatório de mídia preservado em explicação recolhível. Sem novo mecanismo de persistência ou mudança de backend.
- **Feito / consistência:** referências de preço genérico de 30 para 20 min alinhadas em fontes e templates (não tempos de chegada/resposta). Notas agregadas restantes removidas de Hero e LocationPageTemplate. Busca de `aggregateRating` em produção de `src`: nenhuma ocorrência. Depoimentos individuais preservados.
- **Validado / testes:** 710/710 Vitest em 43 arquivos no último run (`/tmp/exec-logs/bgexec_6vk3v9hbtb89hbk72exfg2v30n.log`), incluindo 20 cenários novos de regras + calculadora de cozinha. A expectativa antiga de 30 min foi atualizada para a regra expressa de 20 min, sem afrouxar gates.
- **Validado / gates:** etapas de prebuild executadas em ordem com `--maxWorkers=2` nos Vitest. O `tsc` legado inicial não foi executado: compilação verificada automaticamente pela prévia (`build OK`, último registro de implementação 17:16:49 UTC). Passaram cálculo Node 14/14, manifesto 1/1, módulos de rota 357/357, catálogo (92 itens), conteúdo, guardrail de bancada oficial 99,99, telefone/e-mail, NAP, schemas (1241 rotas / 2836 schemas, zero erros/avisos), metadata única, FAQ 1:1, imagens, sitemaps, indexabilidade e demais etapas. Log: `/tmp/exec-logs/bgexec_3zsrqa5ycs88g8dgtsvxdzhdxm.log`. Scripts/limites não alterados; relatórios alterados somente por timestamp restaurados.
- **Validado / navegador:** Chromium/Playwright em 390/768/1440, reduced-motion e sem overflow horizontal nos diálogos verificados. Cozinha modal 3 térreos=700 e com aéreo/vão=1050; quiz 3 térreos=700 na revisão; equipamento novo até300=99,99; pacote TI com20min=299,99; TV44 polegadas/1000=30%=300. Origem confirmada em mensagem e registro **simulados**, com todas as escritas externas interceptadas e abertura externa substituída no teste. Nenhuma solicitação real, upload, e-mail ou WhatsApp enviado. QA e imagens em `/tmp/browser/round2/`. Escape, volta e revisão exercitados. Não é homologação de entrega real.
- **Skills:** stack-tanstack-start, 0web-skill-router/discovery/design-system/ui-quality-gates, browser-testing e lead-capture-forms. Catálogo local suficiente; sem skills externas ou dependências novas. Marca, contratos e fontes locais preservados.
- **Registro local:** implementação no commit `6a674be50` — “Corrigir Rodada 2: cozinha, informática e classificação do atendimento”. PR/integração remota não confirmadas; não presumir atualização da PR #11.
- **Pendente / separado:** revisão da OS prevista na seção F, não executada por instrução do proprietário. CI/Lighthouse remotos, conciliação com PR/HEAD oficial e publicação aguardam rodada/autorizações correspondentes. Não há resposta pendente sobre os três pontos da seção G.
- **Bloqueado para publicação:** proprietário não autorizou publicar. Nenhuma mudança de banco, migrations, funções de servidor, segredos, infraestrutura ou dependências. Sem auditoria do banco/RLS real. Rollback focal: restaurar arquivos desta rodada a partir da base `999fc17c7` após conciliação, sem mexer em frentes paralelas.

### Rotas e arquivos desta rodada

Rotas principais: `/`, `/orcamento-quiz`, `/montagem-moveis`, `/termos-orcamento`, `/tabela-de-precos`, `/servicos`, `/como-funciona`, hidráulica local e páginas de serviço/localidade que consomem templates compartilhados. Rotas/canonicals/NAP mantidos; `/ordem-de-servico` não alterada.

- `docs/STATUS_EXECUCAO.md`
- `docs/operacao/marido-de-aluguel-precos-condicoes.md`
- `roadmap.md`
- `src/components/AboutServiceTemplate.tsx`
- `src/components/BairroServicoPage.tsx`
- `src/components/BrandCityPageTemplate.tsx`
- `src/components/CategoryPricingBlock.tsx`
- `src/components/EquipmentClassificationFields.tsx`
- `src/components/Hero.tsx`
- `src/components/HomeFAQ.tsx`
- `src/components/HomeServicesQuickCTA.tsx`
- `src/components/KitchenQuoteFields.tsx`
- `src/components/LocalBusinessSchema.tsx`
- `src/components/LocationPageTemplate.tsx`
- `src/components/MediaRequiredNotice.tsx`
- `src/components/MidPriceCTA.tsx`
- `src/components/PriceSection.tsx`
- `src/components/PriceWhatsAppCTA.tsx`
- `src/components/QuickPriceEstimator.tsx`
- `src/components/ServiceLocationPageTemplate.tsx`
- `src/components/ServicePageTemplate.tsx`
- `src/components/ServicePriceEstimator.tsx`
- `src/components/SiloLocalTemplate.tsx`
- `src/components/WhatsAppQuizDialog.tsx`
- `src/config/informaticaPricing.ts`
- `src/config/serviceMinimums.ts`
- `src/config/servicePriceCatalog.ts`
- `src/config/serviceStartingCopy.ts`
- `src/data/informaticaPackages.ts`
- `src/data/localFaqs.ts`
- `src/data/pillarServices.ts`
- `src/data/serviceCityFaqs.ts`
- `src/data/servicoEnrichment.ts`
- `src/lib/kitchenQuote.ts`
- `src/lib/locationSchemas.ts`
- `src/lib/projectSpec.ts`
- `src/lib/triagemMessage.ts`
- `src/pages/ComoFunciona.tsx`
- `src/pages/HidraulicaLocal.tsx`
- `src/pages/Index.tsx`
- `src/pages/OrcamentoQuiz.tsx`
- `src/pages/Servicos.tsx`
- `src/pages/TabelaPrecos.tsx`
- `src/pages/TermosOrcamento.tsx`
- `src/pages/servicos/MontagemMoveis.tsx`
- `src/seo/routesManifest.ts`
- `src/test/ctaWhatsAppCopy.test.tsx`
- `src/test/kitchenQuoteFields.test.tsx`
- `src/test/round2Pricing.test.ts`
- `src/pages/sobre/SobreMaridoAluguel.tsx`

## Triagem — 31/12/2026 (plano aprovado)
- Em andamento: base local `11facad9e`; intenção/prazo compartilhados, localização consistente e texto neutro nos funis existentes. Skills: stack-tanstack-start, ssr-boundaries, browser-testing, 0web-skill-router/discovery/design-system/ui-quality-gates. Catálogo local suficiente; nenhuma skill/dependência externa adicionada.
- Reprodução controlada inicial: resposta IP Curitiba substituiu localização manual SJP no site durante abertura; teste interrompido por locator cujo título mudou. Corrigir guarda central e repetir com locator estável.
- Escopo: somente frontend e testes; sem banco/infra/segredos/publicação. Bairro: quiz possui coluna própria; OS/B2B não possuem, preservar no endereço/descrição/mensagem existentes, sem migration.
- Publicação e preços da produção: aguardar pedido explícito; commit não comprova deploy. Sem confirmação remota de main/PR/CI neste ambiente.

### Triagem — fechamento da rodada (31/12/2026)
- Implementado: intenção explícita no início; quatro prazos; aviso diagnóstico ≠ reparo; remoção do framing de seguro, contadores duplicados e repetição comercial. Cidade guardada preservada na consulta central, inclusive chamada concorrente e edição durante consulta. Prompt global deixa de pedir GPS quando já existe cidade. Avisos do site reutilizam a mesma cidade.
- Funis: modal, quiz online e alias `/orcamento`, OS, videogame, intake B2B e formulário B2B compacto. Bairro vai para `quiz_submissions.bairro`; OS e B2B não têm coluna bairro no contrato versionado: endereço/descrição/mensagem existentes conservam o bairro, sem inventar coluna/migration.
- Acesso empresarial: `/facilities` não renderizava Outlet e ocultava os filhos. Página inicial movida para index e parent passa a Outlet; `/facilities/abrir-chamado` exercitado no navegador. Sem reescrever as páginas irmãs. Novas escolhas ficam em `requestTiming.ts`; sem dependências novas.
- Validado: suíte completa 725/725 em 46 arquivos (`bun run test --maxWorkers=1`); build-errors mais recente `build OK` (18:01:05 UTC). Primeira suíte com 2 workers teve timeout de importação; serial passou sem relaxar limite. Teste B2B usa mock de ResizeObserver e chamadas de serviço, sem envio.
- Navegador: modal até revisão em 390/768/1440; São José dos Pinhais/Centro preservados, zero consultas IP com cidade guardada. Quiz e `/orcamento`, OS, B2B e videogame exercitados; Colombo/Piraquara sem emergência; Escape/teclado, reduced-motion e texto neutro do equipamento verificados. Evidências locais `/tmp/browser/triagem-after` e `/tmp/browser/triagem-details`; nenhuma solicitação real enviada, nenhum banco consultado/alterado. Não comprova entrega de produção.
- Produção consultada, não publicada nesta rodada: `https://www.mestredosservicos.com.br/tabela-de-precos`, navegador mostrou elétrica R$149,99/ponto e fechadura eletrônica R$300. Existe texto antigo "Serviços rápidos em até 30 minutos". Mantido fora do escopo de preços desta rodada; revisar antes de qualquer publicação solicitada. Nenhuma nova publicação, PR/main/CI remota ou atualização do Cloud atribuída a este commit.
- Prévia: usar `/#agendamento`, `/orcamento-quiz`, `/ordem-de-servico`, `/facilities/abrir-chamado` e `/conserto-video-game`. Rollback: restaurar somente os arquivos desta rodada a partir da base `11facad9e`, preservando trabalhos paralelos. Publicação aguarda pedido explícito e confirmação real no domínio.

## Linguagem de valores — 31/12/2026
- Em andamento: base `5b52e6ce6`; comunicação por qualidade, estimativa e avaliação técnica nas calculadoras e funis existentes. Sem alterar tarifas, regras, URLs, IDs, backend ou contratos legais. Orientação comercial salva em memória.
- Implementado: modalidade “Avaliação técnica”, mínimo inicial canônico claramente não fechado, revisão e mensagens sem framing de disputa de preço. Metadata do quiz alinhada. Skills locais de stack, design, discovery e QA; nenhuma dependência externa.
- Validação pendente: testes e navegador sem envio. Prévia tem `build OK` em 18:09:30 UTC. Compilação completa anterior via `oj build` bloqueada por ambiente Nitro não suportado, configuração `vite.config.ts` preservada; não equivale a release validada.
- Validado: 726/726 testes em 46 arquivos; navegador em 390/768/1440 exercitou modal e quiz: mínimo inicial sem falso valor fechado, 30 min = R$149,99, 24 furos = R$480,00, concreto sem tarifa automática e revisão com valor preservado. Nenhum envio real; evidências `/tmp/browser/value-language`. Diff sem erros de whitespace.
- Limites: navegador registrou avisos de divergência de atributos SSR/client, sem exceção de página; não atribuir a este delta nem afirmar ausência de avisos. Validação de compilação da prévia `build OK`; compilação completa/release ainda não homologada. Não publicado; contratos legais e URLs existentes mantidos.

## Build e resumo semanal — 31/12/2026
- **Feito / compilação:** `vite.config.ts` desativa o ambiente Nitro somente quando o executável é o `oj`, cuja validação compila client + SSR e não aceita esse ambiente separado. `vite build` mantém Nitro e a saída completa de publicação; nenhum recurso de servidor foi removido.
- **Validado / compilação:** `oj build --outDir /tmp/mds-build-weekly` concluiu com sucesso; `bunx vite build --outDir /tmp/mds-vite-weekly` concluiu com `✓ built` e gerou `dist/nitro.json`, worker e artefatos de servidor. Build automático mais recente: `build OK` (18:34:13 UTC).
- **Feito / admin:** cartão “Resumo semanal com IA” no painel `/admin`, gerado sob demanda, com total e listas por categoria, urgência e cidade. Rótulo antigo de urgência é apresentado como “Sem urgência, estimativa de valor”, sem alterar o dado armazenado.
- **Feito / backend:** view `public.quiz_submissions_current_week_summary` com `security_invoker = true`, SELECT apenas para `authenticated`/`service_role`; função portada `weekly-summary` exige Bearer, usuário e `has_role(..., 'admin')`. A IA recebe somente agregados, sem nome, telefone, descrição, endereço ou fotos.
- **IA:** `@lovable.dev/ai-gateway` 0.4.1, `streamResponse`, modelo `openai/gpt-6.1-sol`, Responses, `reasoning.effort: low` e JSON schema estrito. Sem timeout manual ou replay automático; geração vazia não chama a IA.
- **Validado / testes:** 729/729 testes em 47 arquivos após os ajustes finais; 3/3 testes de `weeklySummary`. Endpoint sem Bearer respondeu 401.
- **Validado / navegador:** conta `hrq16000@gmail.com`, `/admin`, POST `/api/fn/weekly-summary` 200, total 13, resumo e três dimensões visíveis; capturas desktop 1280×1800 e mobile 390 px em `/tmp/browser/weekly-summary/`. Nenhum envio de WhatsApp ou alteração de solicitações.
- **Pendente:** publicação não foi solicitada nem executada; commit local não comprova deploy. O navegador registrou um aviso de “Root vazio” durante o carregamento, sem impedir o fluxo testado; ele não foi investigado nesta rodada.

## Correção do gate de e-mails — 31/12/2026
- **Feito:** reproduzido o bloqueio de publicação em `scripts/check-no-email.mjs`: o endereço fictício de `src/test/b2bIntakeContext.test.tsx` era tratado como conteúdo público. O gate agora exclui apenas diretórios e arquivos de testes sob `src`; todos os arquivos de `public` continuam sujeitos à verificação. Nenhuma mudança na interface, nos dados ou no canal de atendimento.
- **Validado:** quatro testes de regressão passam (testes de src permitidos; e-mail em componente, arquivo público com nome de teste e link mailto bloqueados). `bun run check:no-email` passou em 1113 arquivos; suíte completa passou com 729/729 testes em 47 arquivos. Build automático de 20:00:16 UTC: `build OK`.
- **Limite:** a publicação completa não foi executada nesta rodada; validação cobre o bloqueio relatado e a compilação automática da prévia. Aviso preexistente de múltiplos clientes de autenticação apareceu na suíte, sem falha de teste.

## Revalidação de produção — 31/12/2026
- **Concluído:** base `34d60eb55`; todas as etapas de prebuild, Vite/Nitro e postbuild passaram numa cópia isolada em `/tmp/mds-production-check` (exit 0). Verificação TypeScript com `oj typecheck -b --noEmit` no lugar do executável `tsc`; Vitest limitado a dois workers. Nenhum gate removido ou limite reduzido; não houve nova falha a corrigir.

- **Regra e caminhos revisados:** dados fictícios de testes não podem bloquear publicação como contato público; conteúdo realmente público continua protegido. `check:no-email` manual e `prebuild` executados com sucesso, workflow `media-quality.yml` lido e confirmado usando o mesmo comando corrigido; proteções de telefone em fontes e artefatos executadas e aprovadas. Não é uma regra de tela, fluxo de cliente ou função de banco; não exige alterar dados, permissões ou formulários.
- **Evidências:** execução de 40 s, log `/tmp/exec-logs/bgexec_6x137w375a9jqsach0b4kygz45.log`; compilação client, SSR e Nitro concluídas, `dist/nitro.json` e `dist/server/wrangler.json` presentes. Health-check final aprovado. Testes do pipeline (fixação, manifesto de rotas, 357 módulos, schemas, FAQ/grafo/error boundary e saída/rollback) passaram; nove testes independentes de proteção de e-mail e saída/rollback passaram. 1241 rotas/2836 schemas sem erro; gate de e-mail aprovou 1113 arquivos.
- **Avisos não bloqueantes:** recomendação do Vite sobre resolução nativa de caminhos; Nitro ignora `inlineDynamicImports` quando há `codeSplitting`; health-check informa chunks pequenos (amostras lidas são exportações/importações legítimas, não arquivos vazios). Mantidos e registrados, sem alterar configuração ou baixar validações.
- **Limites:** build local de produção validado, sem publicação ou homologação do domínio; workflow remoto não executado. Os arquivos e snapshots gerados permanecem na cópia temporária, sem substituir conteúdo versionado. Prévia automática em 20:09:58 UTC: `build OK`.

## Fechamento das pendências da Rodada 3 — 31/12/2026
- **Feito (sem alterar preços/regras):** (1) janela do serviço rápido de R$ 99,99 unificada em 20 min em 47 arquivos (tabela, catálogo, blog, facilities, TI, TV, `public/llms.txt`); diagnóstico de bancada de áudio, monitor e placa de vídeo passou a usar o framing R$ 99,99 simples / R$ 299,99 aberto, com tentativa ou acima de R$ 300, até 24h após a coleta. (2) `Review` e nota agregada removidos do JSON-LD de móveis, construção, Testimonials, ServiceTestimonials, páginas por cidade, Depoimentos e TV TCL/Roku; prop `hideAggregateRating` extinta. (3) cinco links `/termos-orcamento` → `/termos-orcamento-pre-aprovado`. (4) tabela do marido derivada do motor: 1º bloco R$ 99,99 e 1h R$ 299,99; R$ 100 só como bloco adicional; `check-catalog-parity` atualizado. (5) "sob orçamento" trocado por "avaliação técnica"/"valor a confirmar" em 16 arquivos.
- **Validado:** 734/734 testes em 48 arquivos (novo `src/test/rodada3Pendencias.test.ts`, 5 regras); `oj typecheck` limpo; paridade de catálogo, llms.txt, consistência de conteúdo, guardrail de preço, governança editorial e 2836 schemas aprovados; navegador em 1280 e 390 confirmou tabela, link dos termos e ausência de Review/nota em 7 rotas. Prévia: `build OK`.
- **Mantido de propósito:** "30 min" como prazo de resposta/chegada, tempo de montagem, vácuo de ar-condicionado e exemplo de cálculo (30 min = R$ 149,99).
- **Pendente:** restos de "R$ 90" de diagnóstico em páginas de videogame, tela de TV, TCL/Roku, TVFAQ, AgendarDiagnostico e blog (fora do escopo desta passada); `/termos-orcamento` segue 404 sem redirecionamento; `check-cta-coverage` já falhava antes (11 páginas) e continua. Publicação não executada nesta rodada.

## Publicação e homologação ao vivo — 31/12/2026 20:51 UTC
- **Feito:** publicação solicitada e concluída; o domínio oficial `https://www.mestredosservicos.com.br` passou a servir a versão com as cinco pendências da Rodada 3.
- **Evidência (HTML servido, status 200):** `/tabela-de-precos` com "até 20 min" e "A partir de R$ 99,99" na linha do 1º bloco; `/eletricista-curitiba`, `/conserto-som-audio` e `/montagem-moveis-curitiba` com a mesma janela; `/conserto-som-audio` com o framing novo (R$ 99,99 simples / R$ 299,99 para TV, PC e itens acima de R$ 300, até 24h após a coleta); `aggregateRating` e `"@type":"Review"` ausentes em todas as páginas verificadas; "sob orçamento" ausente; `/termos-orcamento` respondendo 404 e `/termos-orcamento-pre-aprovado` respondendo 200, com os links das páginas apontando para este.
- **Limites:** verificação por HTTP direto ao domínio; sem varredura de todas as 912 rotas e sem teste de interação no navegador ao vivo.
