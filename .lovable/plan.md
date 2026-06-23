## Princípios

1. **Uma tarefa por vez.** Cada frente abaixo vira um PR independente. Só avanço para a próxima após seu OK.
2. **Matriz Mestre de Precificação = fonte única.** Antes de qualquer código, fechamos a tabela canônica em `src/data/pricingMatrix.ts` (nova) e todo o resto (pillarServices, estimadores, FAQ, microcopy do quiz) passa a importar dela.
3. **WhatsApp = central de agendamento, não de orçamento.** O quiz só libera o link quando o lead tiver: serviço + endereço (CEP/bairro) + janela desejada + ≥1 foto/vídeo. Sem isso, fica em modo "completar dados".
4. **Sem mexer em múltiplos módulos no mesmo commit.**

---

## Etapa 0 — Aprovação da Matriz Mestre (ANTES de qualquer código)

Vou consolidar num único documento Excel `/mnt/documents/matriz-mestre-precificacao-v1.xlsx` os preços **atuais conflitantes** já encontrados no codebase + as lacunas, lado a lado, para você decidir o valor oficial. Estrutura por linha:

| Categoria | Serviço | Preço atual no site (e onde) | Tempo estimado | Inclui | Não inclui | Acréscimos | Observações | Foto obrigatória? | Exige visita técnica? | **Preço oficial (você preenche)** |

Conflitos já mapeados que precisam da sua decisão:

- **Pintura lisa:** R$ 19,99/m² (1 demão, promocional) × R$ 18/m² (2 demãos) — qual fica?
- **Elétrica 24h:** R$ 400 fechado × R$ 250 visita + serviço — qual modelo?
- **Visita técnica:** hoje aparece R$ 90, R$ 99,99, R$ 149, R$ 250, R$ 299, R$ 360 em estimadores diferentes. Proponho **R$ 99,99 padrão / R$ 250 plantão 24h / R$ 360 bancada eletrônica** — você confirma ou ajusta.
- **Pacote TI 2h:** R$ 299 × valores divergentes em `informaticaPackages.ts`.
- **Guincho:** "a partir de R$ 300" sem tabela por km.
- **39 serviços sem preço** (eletrodomésticos, eletrônicos avançados, construção): listo todos na planilha com sugestão baseada em R$ 99,99/30min + complexidade, mas **não publico nada sem seu aceite linha a linha**.

Entrega da Etapa 0: a planilha + um resumo dos pontos que precisam de decisão. Sem código.

---

## Etapa 1 — Refator do Quiz como filtro de agendamento (após Matriz aprovada)

Escopo único: `WhatsAppQuizDialog.tsx`, `TriagemFlow.tsx`, `triagemMessage.ts`, `GlobalWhatsAppQuizInterceptor.tsx`.

- Remover opção "Sem pressa, só orçamento" — substituir por "Quero agendar / Quero apenas tirar dúvida". A segunda **não abre WhatsApp**; mostra FAQ + formulário de retorno.
- Gate obrigatório antes do botão final: serviço + endereço (CEP ou bairro+rua) + janela (hoje/2h/24h/data) + ≥1 mídia. Botão desabilitado com checklist visível do que falta.
- Mensagem final muda de "Quero orçamento" para **"Quero agendar atendimento"** + dados estruturados + preço já travado pela Matriz.
- Tela de sucesso pós-envio com número de protocolo e instruções.

---

## Etapa 2 — Padronizar campos obrigatórios em todas as páginas de serviço

Escopo: `ServicePageTemplate` + cada pilar em `pillarServices.ts`.

- Adicionar slots fixos no template: **Valor inicial**, **Tempo estimado**, **Inclui**, **Não inclui**, **Acréscimos**, **Observações**, **Foto obrigatória (badge)**, **Agendamento (CTA)**. Slot ausente = warning de build.
- Embutir `MediaRequiredNotice` em todos pilares (já existe, falta uso).
- Migrar `Assistência Premium` para `ServicePageTemplate` (hoje off-template).
- Corrigir breadcrumbs duplicados em `Drywall.tsx` e `Hidraulica.tsx`.

---

## Etapa 3 — Regras operacionais por categoria

Para cada pilar, preencher em `pillarServices.ts` (campos novos vindos da Matriz):

- Limite de altura (NR-35 acima de 2m → exige visita + EPI)
- Casos que exigem visita técnica obrigatória
- Casos de orçamento personalizado (sem preço fechado)
- Inclusões/exclusões padronizadas
- Acréscimos comuns (deslocamento >RM, horário noturno, finais de semana, altura, materiais)

---

## Etapa 4 — Publicar preços/regras dos 39 serviços faltantes

Só executo após Etapa 0 aprovada com os valores oficiais. Crio entradas em `pillarServices.ts` + páginas que herdam de `ServicePageTemplate`.

---

## Próximo passo

Confirme que posso gerar a **Matriz Mestre v1** (planilha em `/mnt/documents/`) com os preços atuais + lacunas + sugestões. Sem código nesta rodada. Quando você devolver a planilha com a coluna "Preço oficial" preenchida, sigo para a Etapa 1.

&nbsp;

&nbsp;

...

Aprovo a estratégia geral, porém com alguns ajustes:

&nbsp;

1. Não criar pricingMatrix.ts nesta fase. Primeiro consolidar a Matriz Mestre em Excel como fonte oficial. A migração para código ocorrerá somente após validação das principais categorias.

&nbsp;

2. Antes da Matriz Mestre, criar uma classificação operacional dos serviços:

&nbsp;

- Serviço definido

- Serviço semitabelável

- Serviço de diagnóstico

- Serviço especializado

- Facilities / proposta personalizada

&nbsp;

Essa classificação será usada para orientar a precificação.

&nbsp;

3. Não bloquear obrigatoriamente o envio por falta de fotos ou vídeos. Existem cenários legítimos onde o cliente não consegue enviar mídia. Serviço, endereço e janela desejada devem ser obrigatórios. Na ausência de mídia, informar que poderá ser necessária visita técnica para diagnóstico.

&nbsp;

4. Para regras operacionais, utilizar como referência inicial o limite operacional de 4 metros de altura. Acima disso, exigir avaliação complementar, podendo envolver escada especial, ajudante, andaime ou outras medidas.

&nbsp;

5. O objetivo principal continua sendo transformar o WhatsApp em central de agendamento e confirmação de atendimento, e não em central de orçamento.

&nbsp;

Pode prosseguir com a geração da Matriz Mestre v1 em modo somente leitura, sem alterar código.