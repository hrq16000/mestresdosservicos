# Alinhamento de schemas por rota

Gerado automaticamente por `scripts/audit-route-schemas.ts` — 1233 rotas auditadas.

| Métrica | Cobertura |
| --- | --- |
| BreadcrumbList | 1232/1233 |
| Service com Offer | 237 rotas |
| FAQPage | 46 rotas |
| ReserveAction (global via SchedulingSchema) | todas as rotas |

## Página → o que estava desalinhado → o que foi corrigido

| Página | Desalinhamento | Correção |
| --- | --- | --- |
| `/servicos/montagem-de-pc/como-funciona` | Rota de serviço sem schema Service | Pendente — herda Breadcrumb/Service do template da rota |
