# Áreas de acesso: cliente, atendente e admin

Você pediu 19 itens. Eles se organizam em 5 blocos. Antes deles, dois pontos que precisam de decisão sua.

## Dois bloqueios

**1. Chave do CallMeBot.** Você enviou apenas o número (41997452053). Falta a chave (a senha numérica que o próprio CallMeBot devolve no WhatsApp quando você ativa o bot). Sem ela, nenhum alerta sai. Assim que você mandar, eu salvo e disparo um alerta de teste para confirmar a chegada.

**2. Entrar só com o número do WhatsApp não é seguro sozinho.** Se a área do cliente abrir apenas digitando o número, qualquer pessoa que saiba o número de outro cliente vê endereço, fotos e histórico dele. Para ser realmente "só o WhatsApp", é preciso enviar um código de 6 dígitos para aquele número — e o CallMeBot só envia para o seu próprio aparelho, não para clientes. Três saídas:

- **A) Número + últimos 4 dígitos + protocolo** (o que existe hoje, porém dentro de uma área com todas as OS daquele número). Sem conta, sem senha, e razoavelmente protegido.
- **B) Número + senha** criada na primeira visita. Continua "entrar pelo WhatsApp", com senha.
- **C) Código por WhatsApp de verdade**, contratando um provedor de envio (custo mensal).

Vou assumir **B** se você não responder, por ser o equilíbrio entre simples e seguro.

## Bloco 1 — Acessos e permissões (base de tudo)

- Perfis: `cliente`, `atendente`, `admin`.
- Login de cliente por número de WhatsApp + senha; vê **apenas** as OS e triagens do próprio número.
- Login de atendente; vê **apenas** as OS atribuídas a ele, sem acesso ao painel admin.
- Você cria e atribui as contas de atendente pelo painel admin.
- Regras de acesso no banco garantem o isolamento, não só a tela.

## Bloco 2 — Área do cliente

- Página com a lista das OS do cliente, linha do tempo de status atualizando sozinha e os anexos enviados.
- Mesma linha do tempo para as triagens (pedidos abertos pelo WhatsApp).
- Página para o cliente pedir aviso automático a cada mudança de status.

## Bloco 3 — Painel do atendente

- Tela pensada para celular: lista das OS em aberto dele, troca de status em um toque, observação interna.
- Sem nenhum acesso às áreas de admin.

## Bloco 4 — Painel admin

- Seção de triagens com filtros por serviço, localidade e status e atualização em tempo real.
- Seção de clientes: quem já abriu OS, quantas, e se o alerta no WhatsApp chegou.
- Ordens de serviço: busca por Código Único e paginação.
- Ordens abertas por bairro (somente aqui, como você escolheu).

## Bloco 5 — Anexos, alertas e testes

- No formulário de OS: prévia da foto, aviso de tipo e tamanho antes de enviar.
- Alerta de triagem e de OS indo pelo CallMeBot com a chave real, com nova tentativa automática em caso de falha.
- Teste automatizado do fluxo completo em tela de celular: preencher, anexar, abrir o WhatsApp e acompanhar a linha do tempo.

## Notas técnicas

- Perfis em tabela `user_roles` já existente (enum `app_role` ganha `cliente` e `atendente`); `service_orders` ganha `assigned_to` e `customer_user_id`; políticas de acesso por `auth.uid()` e `has_role`.
- Vínculo das OS antigas ao cliente pelo número normalizado do WhatsApp.
- Rotas novas sob `_authenticated` para cliente e atendente; admin permanece separado.
- Tempo real via canais do Supabase em `service_orders` e `terms_acceptance` (triagens).
- Alertas continuam passando por `notify-admin`, agora com a chave válida e diagnóstico já implementado.

## Ordem de entrega

Blocos 1 → 2 → 3 → 4 → 5, cada um verificável no navegador antes do seguinte.
