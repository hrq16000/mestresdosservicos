# Status de execução — Mestre dos Serviços

## 30/11/2026 — climatização e política de orçamento

- **Fonte:** histórico de atendimento fornecido pelo titular, usado somente para extrair regras comerciais. Nenhum nome, telefone, endereço, foto ou mensagem individual foi incluído no repositório.
- **Feito nesta rodada:** catálogo de instalação de split até 12.000 BTUs a partir de R$ 600,00; manutenção/limpeza a partir de R$ 350,00; higienização completa a partir de R$ 350,00. Texto canônico de WhatsApp alinhado e página /precos-e-politicas com regra de acesso e posicionamento contra leilão. PMOC B2B continua modalidade contratual separada, sem alteração de preço.
- **Regra:** preço inicial varia com BTUs, posição da condensadora, acesso, materiais e deslocamento. Se o serviço exigir escada ou andaime, o valor inicial de instalação ou limpeza dobra, sujeito à confirmação por escrito antes de começar. Já ter orçamento ou buscar orçamento não implica cobertura do menor preço. Não usar a regra como preço universal de prestadores independentes.
- **Em andamento:** PR desta branch `fix/ar-condicionado-politica-precos-20261130` contra `main`; conferir CI, merge e publicação no host canônico antes de marcar produção como concluída. A PR #7 tem alterações funcionais e gates próprios; não alterar sua branch.
- **Pendente fora deste repositório:** na origem do lead (`precisodeumprofissional.com.br/categorias`), solicitação de instalação de split foi rotulada Eletricista. Identificar o repositório/controlador efetivo e corrigir classificação com prioridade de intenção explícita “split/ar-condicionado”, sem trocar a categoria eleita pelo visitante sem revisão. Exibir preço apenas em portais da operação que assumam esta política; em diretórios ou plataformas de terceiros, usar posicionamento contra leilão sem atribuir ao prestador preço imposto.
- **Validação e publicação:** alterações textuais e catálogo; conferir checks de build, preço, SEO/FAQ e diff final. Sem envio de lead de teste. Publicação e domínio ainda não confirmados neste checkpoint. Reversão: revert da PR se necessário.
- **Rodadas:** 1 rodada deste portal em curso; 1 rodada adicional na origem do lead após identificação do controlador. Outros portais apenas por aderência contratual e base própria, sem propagação automática.


## 30/11/2026 — estabilização focal do CI para política de climatização

### Diagnóstico comprovado do CI da PR #8 (HEAD `6356baff0d2ddf516f85aeab764a00603beb90fe`)
- Build/Prerender parou em uma asserção antiga: `ctaWhatsAppCopy.test.tsx` ainda esperava R$ 179,99 para ar-condicionado, enquanto o novo catálogo corretamente entrega instalação R$ 600,00 e manutenção/limpeza R$ 350,00.
- E2E/A11y parou no prebuild por `scripts/check-phone-visibility.ts` importar `globSync` de `node:fs`, API inexistente no Node 20.20.2 do runner.
- O Vitest global também coletava arquivos Playwright de `e2e/` e dois testes antigos ainda referenciavam `src/App.tsx`/ `index.html`, removidos pela migração para TanStack Start.
- Lighthouse não chegou a executar auditorias: o build interrompeu no prebuild/teste de preço.
- Security baseline falhou em fail-closed porque os secrets `SUPABASE_PROJECT_REF` e `SUPABASE_ACCESS_TOKEN` não estão configurados no GitHub Actions. A publicação do comentário do workflow também não tem permissão de escrita efetiva. Nenhum segredo foi criado, lido ou alterado.

### Corrigido nesta micro-rodada
- Teste de CTA passa a verificar os dois preços atuais e adiciona uma asserção para BTUs, escada/andaime, duplicação do valor inicial e política de não cobrir o menor orçamento.
- Gate de telefone usa varredura recursiva compatível com Node 20, sem dependência nova.
- Vitest limita a coleta a testes de unidade sob `src/`, excluindo Playwright `e2e/`.
- Testes de canonical e do cluster de informática foram atualizados para a arquitetura TanStack Start (`src/routes/__root.tsx` e módulos `src/routes/*.tsx`), sem excluir cobertura.

- A primeira leitura do arquivo após o commit identificou escape duplo na regex de preço do teste; corrigido para regex literal `R\\$ 600,00.*R\\$ 350,00`, preservando o símbolo monetário sem alterar a regra comercial.

- O gate de telefone agora normaliza caminhos e mantém a exclusão explícita de `src/lib/server/`, onde o número é apenas configuração server-side e não conteúdo público.

- A normalização de caminho do scanner usa `String.fromCharCode(92)` para ser compatível com separadores Windows e POSIX.

### Pendente
1. Novo CI no SHA final: build, prebuild, E2E/A11y e Lighthouse ainda precisam executar.
2. Security baseline continua bloqueado até o administrador configurar os dois secrets de GitHub Actions e permitir o scan vinculado ao Supabase. **Não contornar nem transformar a ausência de credenciais em PASS.**
3. Corrigir a classificação de intenção “split/ar-condicionado” no repositório da origem do lead, após identificar o controlador efetivo.
4. Só depois dos gates e confirmação do host canônico, integrar/publicar. Sem envio de lead real de teste.
