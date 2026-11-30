# Roadmap

- [x] Trocar o acesso administrativo para Google e direcionar corretamente após o login.
- [x] Criar login separado para atendentes, restrito ao painel de ordens.
- [x] Garantir que atendentes inativos não acessem nem alterem ordens.
- [x] Validar no celular a mudança de status e a atualização em tempo real para o cliente.

## Checkpoint Rodada 20 — 30/11/2026

- **Feito:** AGENTS.md e contrato do motor/CRM integrados; main consultada `7e9197792a99031ab89d757ada472d2d8d0220b6`. [PR #7](https://github.com/hrq16000/mestresdosservicos/pull/7) aberta, HEAD `f290c2d340e0c8f9236b9d1e74524dc145c74ec9`. [Media Quality PASS](https://github.com/hrq16000/mestresdosservicos/actions/runs/46300910144), [Facilities E2E+A11y PASS](https://github.com/hrq16000/mestresdosservicos/actions/runs/46300910155). [Build & Prerender](https://github.com/hrq16000/mestresdosservicos/actions/runs/46300910142): build e Lighthouse mobile 320/375/414 PASS, E2E cross-links/visual cancelado; workflow incompleto.
- **Em andamento / bloqueado:** [Security Scan](https://github.com/hrq16000/mestresdosservicos/actions/runs/46300910147) falhou no lint Supabase e publicação de comentário (configuração/permíssão previamente identificadas). [Lighthouse](https://github.com/hrq16000/mestresdosservicos/actions/runs/46300910137): desktop e PDP PASS, mobile FAIL (LCP/TBT e CLS no registro anterior). Não reduzir thresholds, dispensar lint ou expor credenciais.
- **Pendente:** localizar causa mobile em rotas afetadas, corrigir apenas componentes/recursos responsáveis; restabelecer configuração e permissões de segurança autorizadas; concluir E2E cancelado e validar 390/768/1440. Reconciliar PR #6 sem duplicar mudanças. Só integrar âmbitos aptos após gates e confirmação do host/domínio oficial. Produção da #7 não confirmada; nenhuma publicação nesta etapa; manter versão anterior. [Evidência anterior](https://github.com/hrq16000/mestresdosservicos/pull/7#issuecomment-7267407305). Não iniciar CRM nesta rodada.
