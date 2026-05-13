# Estratégia: /orçamento como fluxo premium

Este documento define **quando usar o modal `WhatsAppQuizDialog`** e **quando direcionar
para a página `/orcamento`**, e quando pedir **upload de fotos**.

## 1. Objetivo dos dois fluxos

| Fluxo                              | Foco                                                                 | Atrito  | Persistência     |
| ---------------------------------- | -------------------------------------------------------------------- | ------- | ---------------- |
| `WhatsAppQuizDialog` (modal)       | Conversão imediata para WhatsApp (3 passos, sem deixar a página).    | Mínimo  | Salva em `quiz_submissions` com `detected_source = "modal"`. |
| `/orcamento` (página premium)      | Estimativa de preço por categoria + duração + urgência + endereço.   | Médio   | Salva em `quiz_submissions` com `detected_source = "orcamento_quiz"`. |

Ambos terminam **com o cliente no WhatsApp**, mas o `/orcamento` entrega valor antes
(faixa de preço estimada, opção de agendar diagnóstico).

## 2. Quando usar cada um

- **Modal (padrão em quase tudo):** todos os CTAs do site (hero, float, sticky mobile,
  banners, exit intent, links `wa.me`/`tel:` interceptados) abrem o modal.
  Nenhuma página adicional carrega — o cliente está a 3 cliques do WhatsApp.
- **Página `/orcamento` (premium):** quando o usuário **pede preço**, está em uma
  página de pricing (`/precos`, `/servicos/*` com calculadora) ou clica em
  "Calcular orçamento" / "Quanto custa?". O fluxo entrega estimativa antes de
  enviar para o WhatsApp.
- **Nunca** force o cliente a sair do WhatsApp para outra ferramenta — os dois fluxos
  acabam em `wa.me/${PHONE}` com mensagem pronta.

## 3. Quando pedir upload de fotos

Foto reduz dúvidas, acelera diagnóstico e aumenta ticket médio. Mas atrito demais
derruba conversão no celular. Política:

| Categoria                                                  | Modal              | Página `/orcamento` |
| ---------------------------------------------------------- | ------------------ | ------------------- |
| TV / Som / Placa-mãe / GPU / MacBook / iPhone / console    | **Sugerida** (dica visível, não obrigatória) | **Sugerida + benefício explícito** ("envie 1–2 fotos para orçamento mais preciso") |
| Eletrônicos genéricos (notebook, micro-ondas, geladeira)   | Sugerida           | Sugerida            |
| Elétrica / Hidráulica (caso visível: vazamento, queimado)  | Opcional           | Opcional            |
| Marido de aluguel / Montagem                               | Opcional           | Opcional            |
| Informática / Redes (sem hardware)                         | **Não pedir**      | **Não pedir**       |

Regras:
- **Nunca obrigar.** Foto é sempre opcional; o envio para WhatsApp deve fluir mesmo
  sem foto.
- **Limite:** até 3 fotos por solicitação, 5 MB cada (bucket público `quiz-photos`).
- **Compressão:** opcional no cliente — manter qualidade boa o suficiente para
  diagnóstico técnico.
- **Mensagem WhatsApp:** anexar URLs públicas no fim da mensagem ("Fotos: …").

## 4. Persistência e comparação

- Toda submissão (modal ou página) é gravada em `quiz_submissions` com:
  `detected_source` = `"modal"` ou `"orcamento_quiz"`.
- Filtro por canal disponível em `/admin/solicitacoes`.
- Métricas comparativas (abertura → envio → clique WhatsApp) em
  `/admin/conversoes` no card **"Modal vs Página /orçamento"**.
- Eventos rastreados:
  - `whatsapp_quiz_open` (`surface = "orcamento_page"` ou origem do modal).
  - `whatsapp_quiz_submit` (`surface = "orcamento_page"` ou `"quiz_submit"`).
  - `whatsapp_click` (`surface = "orcamento_quiz"` ou origem do modal).

## 5. Fallback de localização (resiliência)

Os dois fluxos seguem a mesma cascata:
1. **GPS** (botão "Usar minha localização") → reverse geocode (Nominatim).
2. **IP** (cascata `ipwho.is` → `geojs.io` → `ipapi.co`) se GPS falhar/negar.
3. **Manual** (sempre disponível: cidade pré-selecionada Curitiba, bairro digitável,
   sugestões de bairros do `BAIRROS_TOP`).

Mensagens (`toast`) explicam o que aconteceu e nunca bloqueiam o envio.
No `/orcamento`, abaixo do botão de GPS há a frase:
> "Sem GPS? Sem problema — escolha a cidade e o bairro manualmente que o orçamento segue normal."

## 6. Roadmap (curto prazo)

- [ ] Adicionar upload de fotos diretamente no `/orcamento` (hoje só o modal tem).
- [ ] Persistir parcial (`localStorage`) no `/orcamento` para não perder dados se o
  cliente recarregar.
- [ ] A/B test: modal-direto vs CTA "Quero estimativa" → /orcamento, comparando
  ticket médio e taxa de fechamento.