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

## Dicas

- Alterou o schema pelo Studio? Rode `bun run db:diff -- -f minha_mudanca`
  para gerar a migration em `supabase/migrations/`.
- Para voltar a apontar para a nuvem, basta remover/renomear o `.env.local`.
- Sem Docker? O app ainda sobe com `bun run dev`, mas as telas que leem o banco
  ficarão vazias.
