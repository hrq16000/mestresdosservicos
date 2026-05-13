## Plano de ação — itens pendentes (priorizados)

A lista é grande e tem dependências (ex.: GSC Service Account exige escolha de auth + secret novo; testes E2E exigem decisão sobre runner). Proponho entregar em **4 ondas**, começando pelas que não bloqueiam nada e dão valor imediato.

---

### Onda 1 — Quiz, endereço e UX (frontend, sem novos secrets)
Foco: completar dados do WhatsApp + corrigir GPS mobile.

1. **Complemento de endereço** (apto/bloco/sala/referência) no `WhatsAppQuizDialog` e `OrcamentoQuiz`, aparecendo só quando `numero` for preenchido. Texto incluído no `buildMessage`.
2. **Sugestões de bairro pós-GPS**: chips clicáveis com 3–5 bairros próximos da cidade detectada, antes da confirmação.
3. **Auto-preenchimento por GPS/IP no OrcamentoQuiz** (espelhar lógica que já existe no `WhatsAppQuizDialog` via `userLocation.ts`).
4. **Coleta/entrega para TV, Som, Placa**: nova etapa opcional ("Levar à oficina" / "Coleta agendada R$ X / Retirada após reparo") incluída no preview e na mensagem.
5. **GPS prompt mobile**: trocar `pointerdown` por `{ once: true, passive: true, capture: true }` e mover toast de fallback para usar `sonner` já existente; respeitar `prefers-reduced-motion`.
6. **Condições de atendimento** no bloco de Garantia das páginas de Placa/TV/Som e mesmo texto refletido no WhatsApp (`buildMessage` quando categoria ∈ {placa, tv, som}).

### Onda 2 — Testes (vitest + Playwright)
7. Unit: `isWarrantyEligible`, `buildMessage` (com/sem modalidade, fallback "sem compromisso", coleta).
8. Unit: `resolveServiceKey` + invariantes de âncoras (`#cidade-*`, `#bairros`, `#garantia`) — falha CI se template divergir do mapa.
9. E2E Playwright: fluxo completo serviço→subserviço→quiz→deep link WhatsApp, validando params e texto final para Placa, TV, Som.
10. E2E: amostragem de combinações bairro×serviço do sitemap (10 rotas) verificando render da seção correta + `og:image` + `<h1>`.

### Onda 3 — SEO infra (precisa de decisão sua)
11. **Social report v2**: resumo apex vs www, contagem de divergências por tag, top 20 problemas. (Sem dependência — posso fazer já.)
12. **Validação de redirects www/apex + canonical/og em todas as rotas do sitemap** como script CI.
13. **Submissão autenticada do sitemap-index ao GSC**:
    - Opção A: **Service Account** (precisa subir JSON como secret `GSC_SERVICE_ACCOUNT_JSON` + adicionar SA como owner verificado da propriedade).
    - Opção B: **OAuth via connector Google Search Console** já listado (mais simples, sem JSON; mas requer conexão sua via `standard_connectors--connect`).
    - **⚠ preciso da sua escolha A ou B antes de implementar.**

### Onda 4 — Analytics
14. Auditar eventos do dataLayer no quiz: garantir disparo único por abertura para `quiz_open`, `quiz_step_skipped`, `quiz_fast_path`, `whatsapp_submit`. Adicionar payload padronizado (`service`, `cidade`, `bairro`, `step`, `equipmentType`, `placement`).
15. Documentar em `/admin/conversoes` os novos campos disponíveis.

---

### Perguntas antes de começar a Onda 1

1. **Coleta/entrega** — qual estimativa de custo usar? (sugestão: "Coleta + entrega na região metropolitana a partir de R$ 30, sob consulta". Confirma ou prefere outro texto/valor?)
2. **GSC (item 13)** — Service Account (A) ou connector OAuth (B)?
3. Posso seguir direto Onda 1 + 2 + item 11 (que não dependem de você) enquanto aguardo respostas para 1 e 2? 

Se você só responder "vai", eu sigo com o default: Onda 1 (texto de coleta = sugestão acima) → Onda 2 → item 11, e paro antes do GSC esperando sua escolha A/B.
