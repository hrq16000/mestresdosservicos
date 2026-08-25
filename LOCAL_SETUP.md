# Rodando o projeto 100% local (sem nuvem, sem internet)

Este guia descreve como subir o site + banco + auth + storage + edge functions
na sua máquina, sem depender de nenhum serviço na nuvem.

## Pré-requisitos

1. **Docker Desktop** (ou Docker Engine) rodando.
2. **Bun** (ou Node 20+) instalado.
3. **Supabase CLI**: `npm i -g supabase` ou `brew install supabase/tap/supabase`.

## Passo a passo

```bash
# 1. Dependências
bun install

# 2. Variáveis locais (o .env.local tem prioridade sobre o .env de produção)
cp .env.example .env.local

# 3. Sobe Postgres + Auth + Storage + Studio locais (Docker)
bun run db:start          # = supabase start

# 4. Cria o schema a partir de supabase/migrations e aplica supabase/seed.sql
bun run db:reset          # = supabase db reset

# 5. Sobe o app
bun run dev:local         # Vite em http://localhost:8080 com LOCAL_OFFLINE=true
```

Opcional, em outro terminal:

```bash
bun run functions:serve   # edge functions locais (supabase functions serve)
```

## URLs e credenciais locais

| Serviço          | URL                          |
| ---------------- | ---------------------------- |
| App              | http://localhost:8080        |
| Supabase API     | http://127.0.0.1:54321       |
| Supabase Studio  | http://127.0.0.1:54323       |
| Postgres         | postgresql://postgres:postgres@127.0.0.1:54322/postgres |
| Inbucket (e-mail)| http://127.0.0.1:54324       |

Usuário admin de teste criado pelo seed: **admin@local.test / admin123**.

## Modo offline (mock de terceiros)

Com `LOCAL_OFFLINE=true` (já no `.env.example`), toda chamada a serviço externo
passa por `src/lib/server/externalFetch.server.ts` e é **simulada**: nada sai da
máquina, apenas um `console.log("[offline-mock] ...")` com sucesso fingido.
Cobertura atual:

- CallMeBot (alertas de WhatsApp) — `notify-admin`, `notify-b2b-lead`
- E-mails transacionais (Resend/Lovable Emails)
- PageSpeed Insights — `lighthouse-run`
- Slack e PagerDuty — `sitemap-status`
- IndexNow / Bing / Google Search Console — bloqueados no cliente por
  `src/lib/invokeFunction.ts` (`VITE_LOCAL_OFFLINE`)

O flag também é inferido automaticamente quando `SUPABASE_URL` aponta para
`127.0.0.1`/`localhost`, então nem é preciso configurá-lo manualmente.

## Scripts úteis

| Script                  | O que faz                                             |
| ----------------------- | ----------------------------------------------------- |
| `bun run dev:local`     | Vite em modo offline apontando para o Supabase local   |
| `bun run db:start`      | Sobe o stack Supabase via Docker                       |
| `bun run db:stop`       | Derruba o stack                                        |
| `bun run db:reset`      | Recria o schema (migrations) e aplica o seed           |
| `bun run db:diff`       | Gera nova migration a partir de mudanças no Studio     |
| `bun run functions:serve` | Serve as edge functions localmente                   |
| `bun run test`          | Testes unitários (vitest)                              |


## Passo a passo detalhado (Docker Compose, 100% offline)

O Supabase CLI já orquestra um `docker compose` internamente (Postgres, GoTrue,
PostgREST, Realtime, Storage, Studio, Inbucket, Kong). Você não precisa escrever
um `docker-compose.yml`: `supabase start` sobe e nomeia tudo com o prefixo
`supabase_*_<project-id>` definido em `supabase/config.toml`.

### 1. Pré-carregar as imagens (única etapa que exige internet)

Faça isso **uma vez**, enquanto ainda houver rede. Depois o ambiente roda offline:

```bash
supabase start          # baixa todas as imagens necessárias
supabase stop           # libera as portas, imagens ficam no cache local
docker image ls | grep supabase
```

Congele também as dependências do app:

```bash
bun install             # popula node_modules e o cache do Bun
bunx playwright install chromium   # opcional, para rodar E2E offline
```

### 2. Subir o stack sem rede

```bash
bun run db:start                 # supabase start (usa só imagens em cache)
bun run db:reset                 # migrations + supabase/seed.sql
supabase status                  # confere URLs/portas e o estado de cada container
```

Se quiser garantir que nada saia da máquina, suba o Docker com a rede externa
desligada — o CLI só usa a bridge local:

```bash
docker network inspect supabase_network_$(grep -m1 '^project_id' supabase/config.toml | cut -d'"' -f2)
```

### 3. Edge Functions offline

```bash
bun run functions:serve          # supabase functions serve (Deno local)
```

Notas importantes:

- Na primeira execução o Deno baixa as dependências das functions. Rode uma vez
  com rede e depois use o cache: `supabase functions serve --no-verify-jwt`.
- Segredos ficam em `supabase/.env` (não versionado). Exemplo mínimo:

  ```bash
  CALLMEBOT_API_KEY=local-fake
  CALLMEBOT_PHONE=+550000000000
  ADMIN_NOTIFICATION_EMAIL=admin@local.test
  LOCAL_OFFLINE=true
  ```

  Passe com `supabase functions serve --env-file supabase/.env`.
- Como `LOCAL_OFFLINE=true`, toda chamada externa é interceptada por
  `src/lib/server/externalFetch.server.ts` e devolve sucesso simulado; nenhuma
  requisição sai da máquina.

### 4. Subir o app apontando para o stack local

```bash
bun run dev:local        # http://localhost:8080
```

O `.env.local` tem prioridade sobre o `.env`; confira que ele aponta para
`http://127.0.0.1:54321` e que `VITE_LOCAL_OFFLINE=true`.

### 5. Verificação rápida (checklist offline)

```bash
supabase status                                   # todos os serviços "RUNNING"
curl -s http://127.0.0.1:54321/rest/v1/ -I | head -1   # 200/401 = PostgREST no ar
curl -s http://localhost:8080/ -o /dev/null -w '%{http_code}\n'
bun run test                                      # unitários
bunx playwright test e2e/triagem-wizard-highlight.spec.ts   # E2E do wizard
```

### 6. Problemas comuns

| Sintoma | Causa provável | Correção |
| --- | --- | --- |
| `failed to pull image` | imagem não estava em cache antes de ficar offline | rode `supabase start` uma vez com rede |
| Porta `54321/54322` ocupada | stack anterior não encerrado | `supabase stop --no-backup` e suba de novo |
| Telas vazias no app | seed não aplicado | `bun run db:reset` |
| `Invalid API key` no app | `.env.local` apontando para a nuvem | reveja `VITE_SUPABASE_URL`/chave anon local (`supabase status`) |
| Function não enxerga segredo | faltou `--env-file` | `supabase functions serve --env-file supabase/.env` |
| E-mail de auth não chega | é esperado: tudo cai no Inbucket | abra http://127.0.0.1:54324 |

### 7. Derrubar tudo

```bash
bun run db:stop          # supabase stop
docker ps -a | grep supabase   # deve ficar vazio
```

## Dicas

- Alterou o schema pelo Studio? Rode `bun run db:diff -- -f minha_mudanca`
  para gerar a migration em `supabase/migrations/`.
- Para voltar a apontar para a nuvem, basta remover/renomear o `.env.local`.
- Sem Docker? O app ainda sobe com `bun run dev`, mas as telas que leem o banco
  ficarão vazias.
