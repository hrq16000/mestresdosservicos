# RODADA 4I-P.R — Reconciliação canônica da auditoria SEO
Somente leitura. Nenhuma correção aplicada.

## 1. Commit auditado
- COMMIT AUDITADO = `24bb9057f9784b492f063a741b256de90f1ddcdc` ("Auditoria SEO informática concluída")
- BRANCH AUDITADA = `edit/edt-22362a5c-10d4-4f60-af8a-e30216bfc552`
- DATA/HORA = 2026-08-08 05:3x UTC
- Todas as conclusões abaixo valem exclusivamente para esse estado.

## 2. Scripts disponíveis (fonte: package.json)
| Gate citado historicamente | Existe agora? | Resultado |
|---|---|---|
| check:seo | NÃO | — |
| check:title-meta | NÃO (equivalente: `check:meta-uniqueness`) | exit 0 |
| check:canonical | NÃO | — |
| check:thin | NÃO | — |
| check:claims | NÃO | — |
| check:trust-claims | NÃO | — |
| check:analytics-parity | NÃO | — |
| check:internal-links | SIM | disponível |
| check:orphan-pages | NÃO | — |
| check:sitemap-source | NÃO (equivalente: `check:sitemaps`) | exit 0 |
| check:editorial-governance | SIM | exit 0 |

Nenhum script novo foi criado.

## 3. Sitemap
`npm run check:sitemaps` → exit 0. 2.404 URLs únicas, 1.227 rotas no manifest, 924 URLs locais, "No blocking issues".
CLASSIFICAÇÃO: **SITEMAP CORRETO**.

## 4. Services
`src/data/services.ts` e `src/pages/ServicoDetalhe.tsx` **não existem** neste repositório. O achado histórico "serviços indexáveis fora do sitemap" referencia arquivos inexistentes → **NÃO REPRODUZIDO**. A fonte real de rotas é `src/seo/routesManifest.ts`, já conciliada com os sitemaps pelo `scripts/normalize-sitemaps.ts` (remove rotas inválidas e duplicadas).

## 5. Editorial fail-closed
`npm run check:editorial-governance` → exit 0 ("2/7 guias indexáveis validados"). Os slugs citados (`como-fazer-manutencao-nobreak`, `notebook-nao-liga-o-que-fazer`, `como-montar-pc-gamer-2026`, `como-fazer-backup-completo-windows-11`) **não existem** no `src/`. Nenhum deles está no sitemap.
CLASSIFICAÇÃO: **EDITORIAL FAIL-CLOSED OPERANTE** (nenhum artigo não aprovado indexável reproduzido).

## 6. /atendimento/*
Não existe rota `/atendimento/:cidade/:bairro` no `src/App.tsx`. A única rota com esse prefixo é `/atendimento-remoto` (1 rota). Total de shells `/atendimento/*` = **0**. O achado das ~300 shells é **NÃO REPRODUZIDO**.

## 7. Title/meta
Gate real existente: `check:meta-uniqueness` → **exit 0**, 1.227 rotas com title/description **únicos e dentro dos limites**, **0 violações**. As "598 violações" são **NÃO REPRODUZIDAS**.

## 8. GSC e período
Janela canônica única: **2026-07-08 a 2026-08-04** (propriedade `sc-domain:mestredosservicos.com.br`). Totais: 351 cliques, 15.461 impressões, CTR 2,27%, posição média 9,06. Home "Submitted and indexed", canonical escolhido pelo Google = `https://www.mestredosservicos.com.br`.

| Query | Cliques | Impr. | CTR | Pos. |
|---|--:|--:|--:|--:|
| conserto de tv em são josé dos pinhais | 6 | 65 | 9,2% | 5,2 |
| conserto de eletrodomésticos em SJP | 2 | 62 | 3,2% | 4,3 |
| conserto de tv em pinhais | 2 | 42 | 4,8% | 5,2 |
| conserto de tv perto de mim | 2 | 49 | 4,1% | 9,2 |
| conserto de tv pinhais | 2 | 40 | 5,0% | 3,4 |

Top páginas: `/assistencia-tecnica-sao-jose-dos-pinhais` (64 cliques), `/conserto-tv-sao-jose-dos-pinhais` (23), `/` (19), `/conserto-tv-pinhais` (17), `/hidraulica` (9).

### Fase 10 — cluster genérico de informática
Nenhuma das queries de informática ("assistência técnica informática curitiba", "técnico de computador", "manutenção computador", "conserto notebook curitiba" etc.) aparece nas linhas retornadas da janela. **SEM DADOS** (volume abaixo do corte de reporte).

## 9. Cidades satélite
`/tecnico-informatica-curitiba`, `-araucaria`, `-colombo`, `-sao-jose-pinhais` **não existem** como rotas. Pergunta sobre captura de queries genéricas por satélites: **NÃO COMPROVADO / DADOS INSUFICIENTES**.

## 10. Página primária do cluster de informática
`/servicos/informatica` e `/tecnico-informatica-curitiba` não existem. As URLs reais são:
| Critério | /informatica | /informatica-curitiba | /assistencia-tecnica-curitiba |
|---|---|---|---|
| intenção | pilar de serviço TI | serviço + cidade | TV/eletrodomésticos |
| title | "Assistência Técnica em Informática em Curitiba e Brasil" | "Assistência Técnica em Informática Curitiba" | "Conserto de TV Smart e Assistência Técnica em Curitiba" |
| H1 | "TI & Informática" | template serviço+cidade | template TV/eletro |
| links internos | 30 | 5 | 3 |
| GSC (janela) | sem linhas | sem linhas | sem linhas |
| local intent | médio | alto | alto (outro cluster) |

**PÁGINA PRIMÁRIA = `/informatica`**. `/informatica-curitiba` = SUPORTE local. `/assistencia-tecnica-curitiba` = OUTRA INTENÇÃO (TV/eletrodomésticos).

## 11. /assistencia-tecnica-curitiba
Title/description são de **TV Smart e eletrodomésticos**, não de consoles. Pergunta "ainda são de consoles?" → **NÃO**. Achado histórico **REFUTADO**.

## 12. B2B
Existentes: `/assistencia-tecnica-empresas-curitiba`. Não existem: `/empresa-de-ti-curitiba`, `/servicos/suporte-tecnico-empresarial`, `/suporte-empresas`. Com uma única URL B2B viva, não há sobreposição mensurável.
RESULTADO: **HIERARQUIA CLARA**.

## 13. Link equity (metodologia única: ocorrências de `"/rota"` em `src/`, excluindo `src/App.tsx`)
| URL | Links |
|---|--:|
| /informatica | 30 |
| /suporte-tecnico | 26 |
| /servicos | 21 |
| /manutencao-notebook | 11 |
| /precos | 10 |
| /rede-wifi | 10 |
| /recuperacao-dados | 8 |
| /formatacao-computador | 6 |
| /informatica-curitiba | 5 |
| /assistencia-tecnica-curitiba | 3 |

`/precos-e-politicas`, `/servicos/*`, `/manutencao-notebook-pc-curitiba` não existem.

## 14. Home
`src/pages/Index.tsx` renderiza `ServicesSection` com link permanente e não condicional para `/informatica`, além do `InternalLinkHub`. Existe link contextual estável para a money page do cluster → **SIM**, mas apenas 1 (o hub de informática); não há links estáveis diretos para notebook/formatação/dados a partir da home.

## 15. Hub /servicos e /informatica
`/informatica` mantém `relatedLinks` permanentes para: formatação, manutenção de notebook, suporte técnico, rede Wi-Fi, backup, recuperação de dados, limpeza de vírus, upgrade de hardware e 6 variações por cidade. Cobertura do cluster: **completa**.

## 16. Canibalização
- NÍVEL A (duplicação técnica): **nenhuma** — `check:meta-uniqueness` exit 0 em 1.227 rotas.
- NÍVEL B (sobreposição semântica): leve entre `/informatica` e `/informatica-curitiba` (pilar vs. pilar+cidade), padrão aceitável.
- NÍVEL C (comprovada por GSC): **inexistente** — nenhuma query de informática com múltiplas URLs na janela canônica.

## 17. TV / placas / monitor
Congelados. Registro apenas: `/conserto-tv-*` concentra o tráfego real (SJP e Pinhais). Não priorizado, não alterado.

## 18. Map Pack
Confirmado como contexto: GBP/Map Pack segue frente externa prioritária ("conserto de tv perto de mim" com posição 9,2). Nenhuma mudança orgânica justificada por essa hipótese nesta rodada.

## 19. Matriz de verdades conflitantes
| Achado histórico | Estado atual | Evidência | Veredito |
|---|---|---|---|
| editorial noindex quebrado | gate verde | `check:editorial-governance` exit 0; slugs citados inexistentes | NÃO REPRODUZIDO |
| services fora do sitemap | `services.ts` inexistente | `ls` + `check:sitemaps` exit 0 | REFUTADO |
| 598 violações title/meta | 0 violações | `check:meta-uniqueness` exit 0 / 1.227 rotas | REFUTADO |
| satélites canibalizam Curitiba | rotas inexistentes | grep `src/App.tsx` | REFUTADO |
| B2B canibaliza | 1 URL B2B viva | grep rotas | NÃO REPRODUZIDO |
| home sem money links | link estável p/ `/informatica` | `ServicesSection.tsx` | REFUTADO (parcial: só 1 money link) |
| `/assistencia-tecnica-curitiba` de consoles | title de TV/eletro | `AssistenciaTecnicaCuritiba.tsx:79` | REFUTADO |
| ~300 `/atendimento/*` | 0 rotas | grep `src/App.tsx` | REFUTADO |

## 20. P0
**Nenhum P0 reproduzido agora.**

## 21. P1 (máx. 3, apenas reproduzidos)
1. Cluster de informática sem impressões reportadas na janela canônica — conteúdo existe mas não gera demanda medida.
2. Home entrega apenas 1 link estável para o cluster de informática (`/informatica`); subpáginas de maior intenção comercial dependem de 2º clique.
3. `/informatica-curitiba` com apenas 5 links internos, muito abaixo do pilar (30), enfraquecendo a variação com intenção local.

## 22. P2 (máx. 5)
1. `/assistencia-tecnica-curitiba` tem nome genérico mas intenção de TV/eletro — risco de expectativa divergente na SERP.
2. `/formatacao-computador` (6 links) sub-linkada frente a termos de maior volume.
3. Sitemaps mantêm 2.404 URLs para 1.227 rotas de manifest — vale checar o excedente local.
4. Documentos de auditoria anteriores citam rotas inexistentes; devem ser marcados como obsoletos.
5. Nenhum gate de canonical/thin content existe no package.json.

## 23. Gates executados
| Gate | Exit | Saída |
|---|--:|---|
| check:meta-uniqueness | 0 | 1.227 rotas únicas |
| check:editorial-governance | 0 | 2/7 guias indexáveis validados |
| check:sitemaps | 0 | 2.404 URLs, no blocking issues |

`npm run build` não foi necessário: os gates leem o manifest e os sitemaps já materializados em `public/`.

## 24. Git final
`git status --short` → apenas este arquivo de documentação novo. `git diff -- src/` e `git diff -- scripts/` → **ZERO ALTERAÇÃO**.

---

## RESPOSTAS OBRIGATÓRIAS
- **A. HÁ P0 ATUAL?** NÃO
- **B. O SITEMAP ESTÁ CORRETO?** SIM
- **C. FAIL-CLOSED EDITORIAL CORRETO NO HTML INICIAL?** SIM (gate verde; nenhum artigo não aprovado indexável reproduzido)
- **D. AS ~300 ROTAS /ATENDIMENTO/* TÊM METADADOS DUPLICADOS?** NÃO — essas rotas não existem
- **E. EXISTE CANIBALIZAÇÃO COMPROVADA POR GSC?** NÃO
- **F. URL PRIMÁRIA DO CLUSTER DE INFORMÁTICA =** `/informatica`
- **G. AJUSTE DE MAIOR IMPACTO CONFIRMADO AGORA:** reforçar link equity interno do cluster de informática — elevar `/informatica-curitiba` e as subpáginas comerciais (notebook, formatação, dados) com links contextuais estáveis a partir da home e do pilar.

## DECISÃO
**ESTADO SEO RECONCILIADO — PRONTO PARA 4I-P.1**

Próximo passo sugerido: abrir 4I-P.1 com no máximo três alterações, exclusivamente os P1 confirmados acima.
