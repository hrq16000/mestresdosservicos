# RODADA 4I-P — Auditoria de dominância SEO em informática

> Somente leitura. Nenhuma alteração de código, copy, rota, schema, canonical ou sitemap foi feita.
> Baseline git no início: árvore limpa (`git status --short` sem saída, `git diff --stat` vazio).

## 1. Resumo executivo

A arquitetura de informática é **tecnicamente correta e semanticamente separada**, mas está
**praticamente invisível para o Google**: em 3 meses (2026-05-08 → 2026-08-04) todo o cluster de
informática somou **~47 impressões e 0 cliques**, e o Semrush (base `br`) não registra **nenhuma**
keyword de informática entre as 146 do domínio. O tráfego real do site vem de TV/eletrônicos,
ferramentas, vidraçaria e hidráulica.

Conclusão: não existe canibalização comprovada. Existe **falta de autoridade e de sinal externo**,
exatamente o que a Rodada 4I-M endereça. As oportunidades internas são poucas e cirúrgicas.

## 2. Metodologia

- Rotas extraídas de `src/App.tsx`; títulos/canonical lidos direto dos arquivos de página.
- GSC: propriedade `sc-domain:mestredosservicos.com.br` (a propriedade citada no briefing,
  `sc-domain:tecnico.curitiba.br`, **não existe** nesta conta). Snapshot 28d + consulta
  query×page de 3 meses com filtro regex de informática.
- Semrush base `br` (dados de terceiro, estimativa — não analytics).
- Gates executados: `check:meta-uniqueness`, `check:internal-links`, `check:anchors`.
  Os gates `check:seo`, `check:trust-claims` e `check:analytics-parity` **não existem** no
  `package.json` (registrado; nenhum gate novo foi criado).

## 3. Inventário (páginas indexáveis de informática)

| URL | H1 / Hero | Title | Canonical | Indexável |
| --- | --- | --- | --- | --- |
| `/informatica` | TI & Informática | Assistência Técnica em Informática em Curitiba e Brasil | auto (CanonicalManager) | sim |
| `/informatica-curitiba` | Informática Curitiba | Assistência Técnica em Informática Curitiba | self | sim |
| `/informatica-sao-jose-dos-pinhais` · `-pinhais` · `-colombo` · `-araucaria` · `-campo-largo` | idem por cidade | idem por cidade | self | sim |
| `/suporte-tecnico` | Suporte técnico em informática | Suporte Técnico em Informática Curitiba \| Remoto e Presencial | self | sim |
| `/manutencao-notebook` | Manutenção de notebook | Manutenção de Notebook Curitiba \| Conserto e Upgrade | self | sim |
| `/formatacao-computador` | Formatação de computador | Formatação de Computador Curitiba \| a partir de R$ 99,99 | self | sim |
| `/upgrade-hardware` | Upgrade de hardware | Upgrade de Hardware Curitiba \| RAM, SSD, Placa de Vídeo | self | sim |
| `/limpeza-virus` | Remoção de vírus | Remoção de Vírus Curitiba \| Limpeza de Malware | self | sim |
| `/backup-dados` | Backup de dados | Backup de Dados Curitiba \| Proteção de Arquivos | self | sim |
| `/recuperacao-dados` | Recuperação de dados | Recuperação de Dados Curitiba \| HD, SSD, Pendrive | self | sim |
| `/rede-wifi` | Rede Wi-Fi | Configuração de Rede Wi-Fi Curitiba \| Instalação de Roteador | self | sim |
| `/assistencia-tecnica-empresas-curitiba` | Assistência técnica para empresas em Curitiba | Assistência Técnica para Empresas em Curitiba \| Suporte de TI | self | sim |
| `/servicos/manutencao-preventiva-empresas` | Manutenção preventiva | — | self | sim |
| `/servicos/montagem-de-pc` | Montagem de PC | — | self | sim |
| `/problemas/computador-lento`, `/problemas/notebook-nao-liga` | sintoma | — | self | sim |
| `/faq-informatica`, `/sobre-informatica` | apoio | — | self | sim |
| `/eletronicos/conserto-de-notebook/{bairro}` | notebook por bairro | gerado | self | sim |

Redirects já existentes (não tocados): `/servicos/manutencao-de-computador` → `/manutencao-notebook`,
`/servicos/upgrade-ssd-ram` → `/upgrade-hardware`, `/servicos/redes-e-wifi` → `/rede-wifi`,
`/servicos/pc-gamer` → `/servicos/montagem-de-pc`, `/servicos/backup-para-empresas` → `/backup-dados`.

## 4. Intenções

| URL | Primária | Secundárias |
| --- | --- | --- |
| `/informatica` | TRANSACTIONAL (hub) | LOCAL, BRAND |
| `/informatica-{cidade}` | LOCAL | TRANSACTIONAL |
| `/suporte-tecnico` | TRANSACTIONAL | B2B |
| `/manutencao-notebook` | TRANSACTIONAL | PROBLEM |
| `/formatacao-computador`, `/limpeza-virus`, `/upgrade-hardware`, `/backup-dados`, `/recuperacao-dados`, `/rede-wifi` | TRANSACTIONAL (serviço) | LOCAL |
| `/assistencia-tecnica-empresas-curitiba`, `/servicos/manutencao-preventiva-empresas` | B2B | LOCAL |
| `/problemas/*` | PROBLEM/SYMPTOM | INFORMATIONAL |
| `/faq-informatica`, `/sobre-informatica`, blog | INFORMATIONAL | — |

## 5. Query → URL

| Cluster | URL mais adequada | Outra competindo? |
| --- | --- | --- |
| técnico / assistência técnica informática Curitiba | `/informatica-curitiba` | `/informatica` (hub nacional), `/suporte-tecnico` — sobreposição leve |
| assistência técnica computador / manutenção computador Curitiba | `/manutencao-notebook` (via redirect) | `/formatacao-computador` — leve |
| conserto/manutenção notebook Curitiba | `/manutencao-notebook` | `/eletronicos/conserto-de-notebook/{bairro}` — sobreposição leve (bairro vs cidade) |
| formatação notebook/computador | `/formatacao-computador` | não |
| upgrade SSD / memória | `/upgrade-hardware` | não |
| computador lento / notebook não liga | `/problemas/*` | não |
| remoção de vírus | `/limpeza-virus` | não |
| backup · recuperação de dados | `/backup-dados` · `/recuperacao-dados` | não |
| suporte técnico empresas / TI para empresas Curitiba | `/assistencia-tecnica-empresas-curitiba` | `/suporte-tecnico`, `/servicos/manutencao-preventiva-empresas` — **sobreposição a observar** |
| rede Wi-Fi empresa | `/rede-wifi` | `/configuracao-wifi-curitiba` — leve |
| PC gamer / montagem | `/servicos/montagem-de-pc` | não |

## 6. GSC

Snapshot 28d (site inteiro): 351 cliques, 15.461 impressões, posição média 9,06; home
"Submitted and indexed", canonical escolhido pelo Google = `https://www.mestredosservicos.com.br`.

Informática, 3 meses, todas as linhas com impressão (0 cliques em 100% delas):

| Query | Página | Impr. | Pos. |
| --- | --- | ---: | ---: |
| conserto de placa mãe notebook curitiba | `/blog/conserto-placa-mae-notebook-curitiba` | 25 | 16,9 |
| conserto de notebook curitiba (+variações) | `/eletronicos/conserto-de-notebook/novo-mundo-curitiba` | 8 | 44–49 |
| reparo placa notebook | `/blog/conserto-placa-mae-notebook-curitiba` | 2 | 7,0 |
| técnico/assistência de informática perto de mim | `/informatica-pinhais` | 4 | 11–11,5 |
| limpeza de pc perto de mim | `/informatica-sao-jose-dos-pinhais` | 2 | 11 |
| assistência técnica notebook SJP | `/informatica-sao-jose-dos-pinhais` | 1 | 22 |
| conserto notebook perto de mim | `/eletronicos/conserto-de-notebook/afonso-pena-sjp` | 1 | 5 |
| wi-fi corporativo curitiba | `/rede-wifi` | 2 | 72,5 |
| upgrade de hardware | `mestredosservicos.com.br/upgrade-hardware` (sem www) | 1 | 46 |

Total ≈ 47 impressões / 0 cliques. **Nenhuma query recebeu impressão em mais de uma URL.**

## 7. Semrush (dados de terceiro)

146 keywords orgânicas, ~54 visitas/mês estimadas. Top pages: `/conserto-ferramentas`,
`/construcao/vidracaria/*`, `/eletronicos/conserto-de-tv/*`, `/montagem-moveis`.
**Zero keywords de informática visíveis.** Confirma ausência de autoridade no cluster, não erro de arquitetura.

## 8. Canibalização

| Par | Classificação |
| --- | --- |
| `/informatica` × `/informatica-curitiba` | SOBREPOSIÇÃO LEVE (hub nacional × landing local; titles quase idênticos) |
| `/suporte-tecnico` × `/assistencia-tecnica-empresas-curitiba` × `/servicos/manutencao-preventiva-empresas` | CANIBALIZAÇÃO PROVÁVEL (mesma intenção B2B, 3 URLs) |
| `/manutencao-notebook` × `/eletronicos/conserto-de-notebook/{bairro}` | SOBREPOSIÇÃO LEVE |
| `/rede-wifi` × `/configuracao-wifi-curitiba` | SOBREPOSIÇÃO LEVE |
| Demais serviços | SEM CANIBALIZAÇÃO |

**Nenhum caso atinge "comprovada por dados"** — o GSC nunca mostrou duas URLs disputando a mesma query.

## 9. Home

A home não lista serviços por link direto no arquivo; a distribuição vem de `ServicesSection`,
que expõe 9 links, incluindo `/informatica`. Informática entra na home em **1 link**, sem
âncora de cidade e sem link para subserviços.

## 10. Hub `/servicos`

Reaproveita `ServicesSection` (mesmos 9 links). Não distribui autoridade para
`/manutencao-notebook`, `/formatacao-computador`, `/upgrade-hardware`, `/limpeza-virus`,
`/backup-dados`, `/recuperacao-dados`, `/rede-wifi`, `/suporte-tecnico`. Âncoras são descritivas,
não há excesso de links, mas o hub funciona só como porta de entrada de 1º nível.

## 11. Profundidade de clique

| Landing | Cliques desde a home |
| --- | --- |
| `/informatica` | 1 (menu macroNav + ServicesSection) |
| `/informatica-{cidade}` | 2 |
| `/suporte-tecnico`, `/manutencao-notebook`, `/rede-wifi`, `/backup-dados` | 2 |
| `/formatacao-computador`, `/limpeza-virus`, `/upgrade-hardware`, `/recuperacao-dados` | 2 |
| `/assistencia-tecnica-empresas-curitiba` | 2 |
| `/problemas/notebook-nao-liga` | 3 |

Nenhuma landing comercial órfã; a mais profunda é uma página de sintoma.

## 12. Órfãs

Nenhuma página de informática sem link interno. Menor densidade: `/problemas/notebook-nao-liga` (2 arquivos)
e `/informatica-curitiba` (4 arquivos) — este último é justamente a landing local mais estratégica.

## 13. Link equity interno (arquivos que linkam cada URL)

`/informatica` 24 · `/suporte-tecnico` 15 · `/backup-dados` 9 · `/assistencia-tecnica` 9 ·
`/manutencao-notebook` 8 · `/servicos/montagem-de-pc` 7 · `/rede-wifi` 7 ·
`/assistencia-tecnica-empresas-curitiba` 6 · `/upgrade-hardware` 5 · `/recuperacao-dados` 5 ·
`/formatacao-computador` 5 · `/problemas/computador-lento` 4 · `/limpeza-virus` 4 ·
**`/informatica-curitiba` 4** · `/problemas/notebook-nao-liga` 2.

Resposta: **não totalmente**. `/informatica-curitiba` recebe menos links internos que páginas de
serviço isolado, apesar de ser a URL local com maior potencial comercial.

## 14. Âncoras

Predominantemente DESCRITIVAS ("Manutenção de notebook", "Informática Curitiba"). Não há padrão
de "clique aqui"/"saiba mais" nas páginas de informática. Nenhuma âncora excessivamente otimizada.

## 15. Breadcrumbs

Hierarquia coerente (`Home → Serviços → …`) com `BreadcrumbList` correspondente via
`PageBreadcrumbs`; sem breadcrumb artificial detectado.

## 16. Canonical

Todas as páginas de serviço declaram self-canonical explícito. `/informatica` não declara e é
coberto pelo `CanonicalManager` (autorreferente, normaliza para `www`). Sem canonical cruzado.
Observação factual: uma impressão foi registrada no host **sem `www`** — o canonical já aponta para `www`.

## 17. Titles

`check:meta-uniqueness`: 1.227 rotas com title/description **únicos** e dentro do limite.
Risco semântico (não duplicação literal): "Assistência Técnica em Informática em Curitiba e Brasil"
(`/informatica`) × "Assistência Técnica em Informática Curitiba" (`/informatica-curitiba`).

## 18. H1

Distintos entre si. O único caso de baixa distinção é hub × cidade
("TI & Informática" × "Informática Curitiba") — aceitável.

## 19. Descriptions

Únicas em todas as rotas pelo gate. A dívida conhecida em `AssistenciaTecnicaCuritiba.tsx:335`
permanece registrada como **dívida separada** (não corrigida nesta rodada).

## 20. Local SEO

Todas as landings comerciais de informática citam Curitiba de forma natural no title/H1/copy.
São José dos Pinhais aparece nas landings de cidade e nos bairros. Sem keyword stuffing local.

## 21. Cidades

6 cidades (`/informatica-{curitiba, sjp, pinhais, colombo, araucaria, campo-largo}`) com conteúdo
gerado por template e blocos locais. Com sinal no GSC: **Pinhais** (7 impressões) e **SJP** (3).
Sem sinal: Curitiba, Colombo, Araucária, Campo Largo. Nenhuma nova cidade sugerida.

## 22. Bairros

`/eletronicos/conserto-de-notebook/{bairro}` — ÚTIL nos bairros com impressão (Novo Mundo,
Bigorrilho, Afonso Pena/SJP), SEM DADOS na maioria. Política anti-doorway preservada: nenhuma
poda nem criação recomendada agora.

## 23. Residencial × B2B

A intenção empresarial **existe** com URL clara (`/assistencia-tecnica-empresas-curitiba`), mas
está diluída em três destinos (com `/suporte-tecnico` e `/servicos/manutencao-preventiva-empresas`).
É a sobreposição mais relevante do cluster.

## 24. Notebook × computador

**AINDA SEM DADOS.** As impressões de notebook existem (bairros/blog); as de "computador" são
inexistentes. Manter separados; não fundir.

## 25. Sintomas

Cobertos: lento (`/problemas/computador-lento`), não liga (`/problemas/notebook-nao-liga`).
Não cobertos como página: travando, aquecendo, tela azul, sem internet — tratados como blocos.
**Sem risco de thin content nem de micro-landings excessivas** hoje; criar mais páginas de sintoma
sem demanda é o principal risco a evitar.

## 26. Serviços específicos

| Serviço | Cobertura |
| --- | --- |
| SSD / RAM | LANDING PRÓPRIA (`/upgrade-hardware`) |
| Formatação | LANDING PRÓPRIA |
| Backup | LANDING PRÓPRIA |
| Recuperação de dados | LANDING PRÓPRIA |
| Vírus | LANDING PRÓPRIA |
| Redes/Wi-Fi | LANDING PRÓPRIA + landings de cidade |
| PC gamer / montagem | LANDING PRÓPRIA |

Cobertura completa. Nenhum serviço ausente.

## 27. Conteúdo editorial

O único conteúdo de informática com sinal real é
`/blog/conserto-placa-mae-notebook-curitiba` (25+2 impressões, posição 7–17) — é a **melhor página
de informática do site em desempenho**, e é um artigo, não uma landing.

## 28. Clusters (arquitetura real)

```text
/servicos
└── /informatica  (hub)
    ├── LOCAL      /informatica-curitiba · -sao-jose-dos-pinhais · -pinhais · -colombo · -araucaria · -campo-largo
    ├── NOTEBOOK   /manutencao-notebook · /eletronicos/conserto-de-notebook/{bairro}
    ├── SERVIÇOS   /formatacao-computador · /upgrade-hardware · /limpeza-virus · /backup-dados · /recuperacao-dados · /rede-wifi · /servicos/montagem-de-pc
    ├── EMPRESAS   /assistencia-tecnica-empresas-curitiba · /suporte-tecnico · /servicos/manutencao-preventiva-empresas
    ├── SINTOMAS   /problemas/computador-lento · /problemas/notebook-nao-liga
    └── CONTEÚDO   /faq-informatica · /sobre-informatica · /blog/conserto-placa-mae-notebook-curitiba
```

## 29. Gap real

| Possível gap | Classificação |
| --- | --- |
| Conserto de notebook (cidade, não bairro) | **DEPENDE DE DADOS** — há impressões em bairros na posição 44–49; a URL de cidade existe (`/manutencao-notebook`) |
| Placa-mãe de notebook | JÁ COBERTO (artigo com melhor desempenho do cluster) |
| Suporte B2B | JÁ COBERTO — problema é concentração, não ausência |
| Sintomas adicionais | VOLUME/INTENÇÃO INSUFICIENTE |
| Novas cidades/bairros de informática | VOLUME/INTENÇÃO INSUFICIENTE |

## 30. Keyword gap

Semrush não mostra o domínio presente em nenhuma query de informática, então não há base para
afirmar gap competitivo específico. Não foi usado "concorrente tem página" como justificativa.

## 31. SERP features

As queries com impressão ("técnico de informática perto de mim", "limpeza de pc perto de mim",
"assistência de informática perto de mim") são **queries de intenção local com Map Pack dominante**
e o site aparece na posição ~11 orgânica. Resposta à pergunta: **sim** — estamos disputando SERP
orgânica em queries cujo clique real vai para o Map Pack. É exatamente o que a 4I-M (GBP) resolve.

## 32. Score de arquitetura SEO — **79/100**

| Critério | Nota | Justificativa |
| --- | ---: | --- |
| Intenção por URL | 17/20 | Uma intenção clara por URL, exceto o trio B2B |
| Canibalização | 11/15 | Nenhuma comprovada; uma provável (B2B) e três leves |
| Interlinking | 15/20 | Sem órfãs, mas hub `/servicos` não desce ao 2º nível e `/informatica-curitiba` é sub-linkada |
| Profundidade de clique | 9/10 | Tudo em 1–2 cliques; um sintoma em 3 |
| Local relevance | 8/10 | Local natural e factual; Map Pack ainda não atendido |
| Query-page alignment | 12/15 | Alinhamento correto; posições fracas por autoridade |
| Cobertura comercial | 7/10 | Cobertura completa, mas sem prova de demanda atendida |

## 33. Top 5 achados

1. **Cluster inteiro sem tração** — 47 impressões e 0 cliques em 3 meses; Semrush não vê nenhuma
   keyword de informática. Impacto alto. Ação futura: 4I-M (GBP + autoridade externa), não novas páginas.
2. **Intenção B2B dividida em 3 URLs** (`/suporte-tecnico`, `/assistencia-tecnica-empresas-curitiba`,
   `/servicos/manutencao-preventiva-empresas`). Impacto médio. Ação futura: eleger
   `/assistencia-tecnica-empresas-curitiba` como canônica de intenção e reapontar links internos.
3. **`/informatica-curitiba` sub-linkada** (4 arquivos, menos que serviços isolados) sendo a landing
   local mais valiosa. Impacto médio. Ação futura: elevar links contextuais do hub e da home.
4. **Melhor ativo do cluster é um artigo** (`/blog/conserto-placa-mae-notebook-curitiba`, pos. 7–17)
   sem link contextual forte para a money page de notebook. Impacto médio. Ação futura: link artigo → landing.
5. **Queries "perto de mim" travadas em ~pos. 11 com Map Pack** — teto orgânico. Impacto alto.
   Ação futura: GBP (4I-M); nenhuma alteração on-page resolve isso.

## 34. P0

**Nenhum.** Sem indexação quebrada, sem canonical errado, sem órfã estratégica, sem rota
estratégica fora do sitemap, sem conflito técnico comprovado.

## 35. P1

1. Consolidar a intenção B2B em uma URL canônica de intenção (sem redirect, apenas interlinking/copy).
2. Aumentar links internos contextuais para `/informatica-curitiba` a partir de `/informatica`, `/servicos` e das landings de serviço.
3. Link contextual do artigo de placa-mãe de notebook → `/manutencao-notebook`.

## 36. P2

1. Diferenciar o title de `/informatica` (hub/nacional) do de `/informatica-curitiba` (local).
2. Dívida separada: description em `AssistenciaTecnicaCuritiba.tsx:335`.
3. Dívida separada: `check:anchors` acusa `id="main-content"` duplicado em 5 páginas de admin (noindex, fora deste cluster).

## 37. O que NÃO fazer

- Não criar novas cidades ou bairros de informática.
- Não criar landing por sintoma (travando, aquecendo, tela azul) sem demanda comprovada.
- Não fundir notebook e computador — ainda sem dados.
- Não alterar title/description por CTR: n é baixo demais (0 cliques, ≤25 impressões por query).
- Não podar nenhuma página por ausência de dados no GSC.
- Não aplicar redirect entre as URLs B2B nesta fase.
- Não tratar ausência de tráfego como P0.

## 38. Git final

`git status --short`, `git diff --stat`, `git diff -- src/`, `git diff -- scripts/`:
**apenas a criação deste relatório em `docs/`. Zero alteração em `src/` e `scripts/`.**

---

## Perguntas obrigatórias

1. **Qual URL deve ser a principal autoridade para "assistência técnica em informática em Curitiba"?**
   `/informatica-curitiba`. `/informatica` deve permanecer como hub nacional/temático.
2. **Existe canibalização real?** Não comprovada por dados. Provável apenas no trio B2B.
3. **Qual página recebe autoridade interna abaixo do que merece?** `/informatica-curitiba` (4 links internos).
4. **Qual cluster tem o maior gap comercial real?** Nenhum gap de cobertura; o maior gap é de
   **autoridade local externa** (Map Pack) no cluster "perto de mim".
5. **Temos páginas demais, de menos ou o número certo?** **O número certo** — com 3 URLs a mais do
   que o necessário no eixo B2B.

## Decisão final

```text
ARQUITETURA SEO DE INFORMÁTICA TEM OPORTUNIDADES CIRÚRGICAS
```

## Próximo passo

Abrir **4I-P.1** apenas para os 3 ajustes P1 (consolidação de intenção B2B por interlinking,
reforço de links internos para `/informatica-curitiba`, link artigo → money page), com diff mínimo
e gates completos. O esforço principal continua na **4I-M** (GBP e autoridade externa).
