# Alinhamento de Conteúdo + Ordem de Serviço Formal

## Fonte da verdade (consolidada com suas respostas)


| Item                                                                              | Valor / Regra                                                                                 |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Visita técnica presencial até 30 min                                              | **R$ 99,99**                                                                                  |
| Diagnóstico em bancada (equipamento levado pelo cliente ao parceiro)              | **R$ 99,99** sem compromisso                                                                  |
| Taxa de coleta OU entrega (cada uma)                                              | **R$ 99,99**                                                                                  |
| Pacote: diagnóstico + coleta + tentativa de reparo (sem troca de peças) + entrega | **R$ 299,99**                                                                                 |
| **Valor mínimo após 24h da coleta** (diagnóstico + coleta + entrega inclusos)     | **R$ 299,99**                                                                                 |
| Cancelamento até 24h da coleta                                                    | apenas R$ 99,99 (diagnóstico)                                                                 |
| Peças                                                                             | **não inclusas** em nenhum pacote                                                             |
| Atendimento sem custo                                                             | **somente via WhatsApp**                                                                      |
| Rede                                                                              | +5 prestadores em todo o Brasil — equipamento pode ser enviado para qualquer unidade parceira |


## Correções de conteúdo (sem mudar layout)

1. `src/components/ServicePriceEstimator.tsx` — trocar "R$ 90,00" por "R$ 99,99" no aviso amarelo e no texto da mensagem WhatsApp; ajustar copy para refletir 24h.
2. `src/lib/projectSpec.ts` — substituir linha "R$ 120,00 visita técnica" por "R$ 99,99 (visita técnica até 30 min / diagnóstico / coleta / entrega — cada item)".
3. `src/pages/TermosOrcamentoPreAprovado.tsx` (ou equivalente `/termos-orcamento-pre-aprovado`) — reescrever seção de valores usando a tabela acima; adicionar bloco explícito sobre **24h**, rede nacional de parceiros e envio interestadual do equipamento.
4. Buscar globalmente `R$ 90`, `R$ 120`, `R$99` sem vírgula, `90,00` para varrer resíduos e alinhar.
5. Manter valores variáveis por serviço (item 6) e ranges de schema (JSON-LD) inalterados.

## Nova feature: Ordem de Serviço (OS) obrigatória

Fluxo único, reaproveitado em:

- CTA "Aceitar termos" na página `/termos-orcamento-pre-aprovado`
- Encerramento do `WhatsAppQuizDialog` (após mídia obrigatória)
- CTAs de coleta/diagnóstico

Etapas do formulário:

1. **Dados do cliente** — nome, WhatsApp, endereço de coleta.
2. **Descrição do problema + fotos/vídeos obrigatórios** (reaproveita gate atual).
3. **Ciência de valores** (tela dedicada, texto fixo):
  > "R$ 99,99 cobre apenas coleta OU diagnóstico OU entrega, isoladamente, e é válido para cancelamento em até **24 horas após a coleta**. Após 24h, o valor mínimo é **R$ 299,99** (diagnóstico + coleta + entrega inclusos, peças à parte). Equipamento pode ser enviado a qualquer parceiro da nossa rede nacional para diagnóstico/reparo."  
  >  Checkbox obrigatório: *"Li e concordo. Estou ciente de que após 24h da coleta não tenho direito a desistência sem custo de R$ 299,99."*
4. **Assinatura de aceite** — coleta automática de: IP, geolocalização (permissão), user agent, device, viewport, rota atual, timestamp, versão dos termos. Checkbox final: *"Confirmo esta Ordem de Serviço e autorizo o registro dos meus dados técnicos."*

Persistência: nova tabela `service_orders` no backend com RLS (insert público, select apenas admin), gravando todos os campos acima + payload das fotos referenciadas.

Após aceite → redireciona para WhatsApp com número da OS no texto (ex.: `OS #MDS-YYYYMMDD-XXXXX`).

## Detalhes técnicos

- Componente novo: `src/components/ServiceOrderForm.tsx` (multi-step, reaproveita `MediaRequiredNotice`).
- Hook: `src/lib/serviceOrder.ts` para captura de contexto (IP via `ipapi`, geo via `navigator.geolocation` opcional, resto via `window`).
- Migração SQL: `service_orders (id, protocol, name, whatsapp, address, description, media_refs jsonb, ip, geo jsonb, user_agent, device, viewport, route, terms_version, accepted_at, created_at)` + GRANT + RLS.
- Página `/termos-orcamento-pre-aprovado`: caixa "Abrir Ordem de Serviço" no final que abre o mesmo formulário em modal.
- Quiz atual: no último passo, substituir CTA direto de WhatsApp por "Confirmar Ordem de Serviço" que dispara o mesmo fluxo compacto (steps 3 e 4 apenas, pois nome/WhatsApp/mídia já foram coletados).

## Escopo NÃO incluído

- Nenhuma mudança de design, cores, layout ou navegação.
- Nenhum ajuste em schemas JSON-LD com ranges (item 6 mantido).
- Nenhuma alteração no valor mínimo declarado no `Precos.tsx` acima de R$ 99,99 (isso é o mínimo de atendimento; R$ 299,99 é o mínimo pós-24h e será tratado como política, não como preço de vitrine).

## Entrega

Ao final, tabela `página → antes → depois` cobrindo cada arquivo tocado + link para a nova rota/modal de Ordem de Serviço.

&nbsp;

# Respostas às 6 perguntas — pode aplicar as correções

&nbsp;

## 1. Cancelamento

Não é bem "cancelamento" — é uma janela de decisão de 24h.

- Diagnóstico dentro de até 24h após a coleta = **R$ 99,99**, sem compromisso. Cliente pode desistir e recebe o item de volta sem reparo.

- Após 24h da coleta, não há mais desistência e o valor mínimo passa a ser **R$ 299,99** (ver item 2).

&nbsp;

## 2. Valor mínimo

**R$ 299,99** (não R$ 300,00). Cobre diagnóstico + coleta + tentativa de reparo compatível (sem substituição de peça) + entrega. Peças nunca inclusas — cobradas à parte.

&nbsp;

## 3. "R$ 99,99 por até 30 minutos"

Manter como está em todas as páginas/meta tags/schema. É a mesma coisa do diagnóstico sem compromisso.

&nbsp;

## 4. "Abatida 100% se aprovar"

Manter o texto como está. Só corrigir os valores: onde aparecer R$ 90,00, trocar por R$ 99,99. R$ 90,00 nunca existiu como valor real — foi sempre erro de digitação/dado antigo.

&nbsp;

## 5. R$ 120,00 em `projectSpec.ts`

Substituir por **R$ 99,99**.

&nbsp;

## 6. JSON-LD (`lowPrice` / `priceRange`)

Manter como está — o valor varia conforme o serviço.

&nbsp;

---

&nbsp;

## Correção extra (fora das 6 perguntas, mas está errada no seu próprio levantamento)

No item 6 da sua tabela, `src/lib/projectSpec.ts:59` e `public/rss.xml:56` falam em **"autorização de R$ 300,00 para diagnóstico em bancada"**. Isso está errado em conceito, não só em valor: diagnóstico em bancada (cliente leva o equipamento até um parceiro) é o mesmo caso do item 1 — **R$ 99,99, sem compromisso** — porque não envolve coleta nem entrega. Não é o valor mínimo de R$ 299,99. Se aplicar só a troca mecânica de R$ 300 → R$ 299,99 nessa linha específica, o valor fica errado. Ajustar para R$ 99,99 e reescrever a frase para tirar a palavra "autorização" (implica compromisso, que não existe nessa etapa).

&nbsp;

## Fonte da verdade final (para todas as ocorrências no site)

- **R$ 99,99** = diagnóstico/visita técnica até 30 min, sem compromisso. Inclui coleta + entrega quando aplicável. Mesmo valor para diagnóstico em bancada num parceiro. Válido para o cliente decidir em até 24h após a coleta.

- **R$ 299,99** = valor mínimo se o cliente não desistir em até 24h após a coleta. Inclui diagnóstico + coleta + tentativa de reparo compatível (sem troca de peça) + entrega. Peças cobradas à parte, valor variável.

- Após 24h da coleta, não há mais direito de desistência.

- R$ 90,00 e R$ 120,00 nunca foram valores reais — trocar por R$ 99,99 em toda ocorrência.

&nbsp;

## Pode prosseguir

Aplique as correções acima em uma única passada e devolva a tabela final: página → antes → depois.

&nbsp;

&nbsp;