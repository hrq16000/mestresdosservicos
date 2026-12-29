# Status de execução

## 2026-12-29 — redução de telemetria de bots

- **Feito:** rastreadores conhecidos deixaram de gerar registros de localização, métricas de desempenho, funil, cookies e eventos B2B no cliente. O banco também rejeita bots nas tabelas que guardam `user_agent`.
- **Limpeza:** removidos 123.072 registros de `location_consent_log`, 2.506 de `web_vitals` e 7 de `consent_preferences`. Registros de visitantes comuns, leads, ordens e demais dados foram preservados.
- **Validação:** 670 testes passando; build OK; tentativas controladas com Googlebot foram recusadas pelo banco sem criar registros; as três restrições estão validadas.
- **Pendente:** o PostgreSQL ainda precisa processar as linhas removidas para liberar espaço físico; a exclusão reduz a carga lógica imediatamente, mas não garante redução imediata do armazenamento alocado.
- **Bloqueado:** nenhum. Nenhuma publicação ou alteração de infraestrutura foi feita nesta rodada.
