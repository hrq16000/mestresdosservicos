# Plano — Melhorias no GPS + Fallback do OrçamentoQuiz

Base atual já implementada: GPS → IP → manual + datalist. Este plano adiciona **resiliência, silêncio e memória** sem quebrar o fluxo existente.

---

## a. Detecção silenciosa de permissão de geolocalização

- Usar `navigator.permissions.query({ name: "geolocation" })` para saber, **antes** de pedir o GPS, se está `granted`, `prompt` ou `denied`.
- Se `denied`: pular GPS direto para IP, sem toast vermelho (apenas info discreta: "Usando localização aproximada por rede").
- Se `granted`: chamar GPS sem mostrar spinner longo.
- Se `prompt`: comportamento atual (clique do usuário dispara).

## b. Auto-preenchimento invisível por IP ao entrar no Step 1

- Quando o usuário avançar para o passo "Onde será o atendimento?", disparar `detectByIP()` em background (sem toast, sem spinner bloqueante).
- Se a cidade detectada bater com `CITIES`, pré-selecionar **sem sobrescrever** se o usuário já tocou no campo (flag `cityTouched`).
- Sugestões de bairro (`BAIRROS_TOP` da cidade) já ficam visíveis no `datalist`.

## c. Timeout + retry inteligente do GPS

- Adicionar `timeout: 8000` e `maximumAge: 60000` em `getCurrentPosition` (revisar `detectByGPS`).
- Em caso de `TIMEOUT` ou `POSITION_UNAVAILABLE`, **cair silenciosamente** para IP em vez de mostrar erro.
- Apenas `PERMISSION_DENIED` mostra mensagem amigável ("Sem problema — selecione cidade e bairro abaixo").

## d. Memória da última localização confirmada

- Estender `src/lib/addressHistory.ts` com `getLastConfirmedAddress()` / `setLastConfirmedAddress({city, bairro})`.
- Ao montar o Step 1, se houver último endereço confirmado **e** nenhum valor detectado ainda, pré-preencher cidade + bairro.
- Gravar quando o usuário clica em "Confirmar endereço" (`addressConfirmed = true`).

## e. Validação cruzada cidade × bairro

- Quando o usuário digita um bairro, verificar via `bairroMatch.ts` se ele pertence à cidade selecionada.
- Se pertencer a outra cidade do atendimento, sugerir trocar: chip discreto "Esse bairro fica em **São José dos Pinhais** — trocar?".
- Sem bloquear envio; apenas sugestão (CDC-friendly).

## f. Telemetria do funil GPS (alimenta painel Quiz vs Modal)

- Disparar `track()` com eventos:
  - `quiz_geo_attempt` (clicou em "Usar minha localização")
  - `quiz_geo_success` (com `source: "gps" | "ip"`)
  - `quiz_geo_denied` / `quiz_geo_timeout` / `quiz_geo_unavailable`
  - `quiz_address_confirmed` (já existe? validar)
- Permite medir no `/admin/quiz-vs-modal` a taxa real de sucesso do GPS vs IP vs manual.

## g. Acessibilidade e UX final

- `aria-live="polite"` no bloco de feedback de localização (toast + texto inline).
- Botão "Usar minha localização" com `aria-busy={geoLoading}`.
- Foco automático no campo "Bairro" quando GPS/IP preenchem a cidade mas não o bairro.

---

## Arquivos previstos

- `src/lib/userLocation.ts` — timeout/retry, classificação de erro GPS
- `src/lib/addressHistory.ts` — `getLastConfirmedAddress` / `setLastConfirmedAddress`
- `src/lib/bairroMatch.ts` — helper de cidade × bairro (provavelmente já existe; só consumir)
- `src/pages/OrcamentoQuiz.tsx` — orquestração silenciosa (a, b, d, e, f, g)
- `src/lib/track.ts` — confirmar eventos (sem schema novo)

## Garantias de não-regressão

- Nenhum campo obrigatório novo.
- Fluxo manual continua idêntico (Select cidade + Input bairro com datalist).
- Sem novas dependências.
- Sem mudanças em rotas, sitemap, schemas JSON-LD ou Supabase.

---

Posso seguir com **a → g** em ordem, ou prefere priorizar um subconjunto (ex.: só **a, b, c, d** que dão maior ganho com menor risco)?
