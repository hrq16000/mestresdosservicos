# Triagem do WhatsApp: tom, prazo para resolver, cidade e repetições

## O que encontrei

**Cidade diferente da página inicial (confirmado no código).** A página inicial usa a cidade que já está guardada no aparelho do visitante. A triagem, ao abrir, ignora essa cidade e faz uma nova consulta pela internet (por IP), e o resultado dessa consulta substitui a cidade guardada — inclusive quando o visitante já tinha confirmado a cidade. Como a consulta passa por três serviços diferentes, ela pode responder "Curitiba" numa vez e "São José dos Pinhais" em outra. É daí que vem a divergência. Não reproduzi o caso exato do seu aparelho; o primeiro passo é reproduzir e confirmar.

**Bairro não identificado.** A consulta por IP só devolve cidade, nunca bairro. Hoje o bairro só é preenchido pelo GPS ou quando a página já é de um bairro específico.

**Repetição e conflito de mensagens.**

- "Orçamento pelo WhatsApp 100% grátis / já é o seu agendamento" aparece na tela de abertura, numa etiqueta fixa em todas as etapas e de novo na etapa de condições.
- As mensagens se contradizem: "já é o seu agendamento" x "sem compromisso" x "nada é contratado nesta etapa".
- Dois contadores ao mesmo tempo: o título mostra "1/4" e, logo abaixo, "Sobre o equipamento — 3/4".
- "Modalidade e valor serão confirmados" aparece na abertura e novamente na etapa de condições.

## O que vou mudar

### 1. Tom mais curto e neutro

- Tela de abertura: retirar "Curitiba é uma cidade cara… não preço de marketplace" e reduzir para três linhas objetivas (como funciona, o que enviar, quando o valor é confirmado).
- Etapa do equipamento: trocar "Imagina que seu equipamento vale quanto — como se fosse um seguro?" por "Quanto vale o equipamento hoje? (aproximado)". Encurtar a explicação abaixo para uma linha.
- Revisar os demais textos da triagem com a mesma regra: frase curta, sem adjetivo de venda.

### 2. Intenção logo no começo

Nova primeira pergunta, uma tela, dois botões:

- "O que você precisa agora?" → **Quero resolver** / **Estou pesquisando valores**

A resposta segue na mensagem do WhatsApp e no registro do pedido, para o atendimento priorizar. Ninguém é bloqueado.

### 3. "Qual a urgência?" vira prazo para resolver

- Pergunta: **"Em quanto tempo quer resolver?"**
- Opções: **O mais rápido possível** · **Nas próximas 72 horas** · **Nas próximas semanas** · **Nos próximos meses**
- Sai "Hoje (emergência)" e sai "Sem pressa, só orçamento".
- Ao escolher "O mais rápido possível", aparece uma linha: "Hoje conseguimos fazer o diagnóstico. A data do reparo é confirmada depois da avaliação."
- Mesma troca no formulário de orçamento da página /orcamento, que usa as mesmas opções.

### 4. Cidade igual à do restante do site

- A triagem passa a usar a cidade já guardada e só consulta por IP quando não existe nenhuma.
- Cidade confirmada pelo visitante (escolhida ou por GPS) nunca é substituída por consulta de IP.
- A cidade aparece com um "Trocar" ao lado, para correção em um toque.

### 5. Bairro sem pedir GPS

- Reaproveitar o bairro já conhecido (página de bairro, escolha anterior, pedido anterior).
- Quando não houver, mostrar os bairros da cidade como botões de um toque, além do campo de digitar que já existe.
- Opcional (ver abaixo): campo de CEP que preenche cidade e bairro.

### 6. Repetições e conflitos

- Manter "orçamento grátis" em um único lugar (abertura) e retirar a etiqueta fixa e a caixa repetida da etapa de condições.
- Uma só frase sobre compromisso, sem contradição: "Você só decide depois de receber a proposta."
- Um único contador de etapas no título; as telas do equipamento deixam de mostrar "x/4" próprio.

## O que não muda

Preços, regras de cobrança, termos, envio de fotos obrigatório, registro do pedido e o número do WhatsApp. Nada é publicado sem você pedir.

## Detalhes técnicos

- `src/components/WhatsAppQuizDialog.tsx`: efeito de abertura (deixa de chamar `detectByIP()` quando `getUserLocation()` devolve cidade; nunca sobrescreve `source` manual/gps), `URGENCIES_FULL`, textos da intro, etapa 3, badge do cabeçalho, novo estado `intent`, `buildMessage` e payload do lead (intenção dentro de `descricao`, sem coluna nova).
- `src/lib/userLocation.ts`: `detectByIP` não grava por cima de localização `manual`/`gps`.
- `src/components/EquipmentClassificationFields.tsx`: rótulo do valor, resumo "Valor estimado" (sem "como seguro"), remoção do contador próprio.
- `src/lib/urgencyWindow.ts` e o reset de "Hoje (emergência)": deixam de ser usados na triagem; conferir `OrcamentoQuiz.tsx`, `OsOpenForm.tsx`, `VideoGameQuizDialog.tsx`, `B2BIntake.tsx` e filtros do admin que comparem o texto antigo de urgência antes de remover.
- Rascunho salvo no aparelho: descartar valor antigo de urgência que não exista mais.
- Testes: atualizar os que citam os textos antigos; novo teste para "cidade guardada não é trocada pela consulta de IP" e para as quatro opções de prazo.
- Verificação no navegador em 390 e 1440, com cidade guardada "São José dos Pinhais", sem envio real.
- Sem banco, sem dependências novas, sem publicação.

## Ideias opcionais

- Campo de CEP (consulta gratuita aos Correios/ViaCEP) para preencher cidade e bairro com precisão — é a forma mais confiável de ter o bairro sem GPS, mas envia o CEP a um serviço externo.

&nbsp;

&nbsp;

&nbsp;

&nbsp;

Pode executar o plano — aprovado. O diagnóstico bate com o código. Faça tudo numa única passada, com estes ajustes:

1. Cidade em TODOS os funis: a correção não é só do modal. O quiz online (/orcamento-quiz) e /orcamento também chamam detectByIP. Coloque a guarda no próprio detectByIP: nunca sobrescrever cidade já guardada (manual, GPS ou IP já resolvido); só consultar IP quando não houver nenhuma. Home e triagem usando a mesma cidade guardada.

2. Bairro no registro: além dos botões de 1 toque, grave o bairro no pedido (campo bairro) — ele define rota/logística.

3. "O mais rápido possível": mantenha o aviso "hoje = diagnóstico; reparo confirmado depois da avaliação" e NÃO ofereça emergência para Colombo/Piraquara.

4. Consistência em TODOS os funis (modal, quiz, /orcamento, OS, videogame, B2B): a pergunta de intenção (Quero resolver / Estou pesquisando valores), os 4 prazos, o tom curto e o contador único — não só a urgência.

5. Remova também a repetição de "Modalidade e valor serão confirmados" (aparece na abertura e de novo nas condições).

Guardrails de sempre: sem banco/infra/dependências novas, testes passando, nada publicado sem eu pedir. No fim, me mostre a prévia.

IMPORTANTE: o site ao vivo ainda está com os preços antigos da Rodada 2 (confira /tabela-de-precos: elétrica ainda 99,99, fechadura 249,99, "30 min"). Quando publicar, confirme que o deploy foi ao ar DE VERDADE no Lovable Cloud — commit no GitHub não é deploy.