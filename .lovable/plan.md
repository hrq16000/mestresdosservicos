## Objetivo
Transformar o WhatsAppQuizDialog em fluxo de microetapas (≈1 pergunta por tela, com pares curtos permitidos) sem alterar campos, validações, fast-path, draft, termos, pacotes ou submit.

## Escopo desta rodada
Apenas `src/components/WhatsAppQuizDialog.tsx` + um pequeno arquivo auxiliar de definição de microetapas. Os demais itens (bairros curados, cases B2B, auditoria de schemas, microcopy Pintura/Elétrica) ficam para rodadas seguintes para evitar regressão e manter cada PR auditável.

## Arquitetura proposta

```text
Etapa 0  →  Aviso "já agenda no WhatsApp" (mantida)
Etapa A  →  Serviço (universal)  OU  Subserviço (contextual)
Etapa B  →  Descrição livre (se aplicável) + fotos opcionais
Etapa C  →  Urgência
Etapa D  →  Tipo de imóvel + Cidade  (par curto)
Etapa E  →  Bairro + endereço/complemento
Etapa F  →  Pacote (apenas Informática elegível) ou Termos
Etapa G  →  Nome + WhatsApp  (par curto: contato)
Etapa H  →  Resumo + LGPD + envio
```

Fast-path mantém pulo direto (A → G). Footer sticky, progresso `i/N` recalculado dinamicamente, scroll interno preservado.

## Implementação técnica

1. Substituir `useState(step)` por um array `microSteps: MicroStepId[]` derivado do contexto atual (isFastPath, isContextual, serviço selecionado, elegibilidade de pacote).
2. Função `computeSteps()` re-executa quando muda serviço / fast-path / informática elegibilidade — recalcula array e mantém o índice atual válido (clamp).
3. Cada microetapa é um pequeno componente render-prop dentro do mesmo arquivo (sem extrair, para não quebrar refs/draft):
   - `renderMicro(id)` retorna o JSX existente já testado (apenas movido para dentro do switch).
4. Validação por microetapa: dicionário `microValidators[id]` consulta o mesmo `valid.*` já calculado.
5. Footer sticky:
   - Voltar: `idx > 0`
   - Avançar: enquanto `idx < steps.length - 1`
   - Enviar: na última (H)
6. Persistência draft: salvar `microStepId` (não índice) para resiliência a mudanças na ordem.
7. Tracking: manter eventos atuais; adicionar `quiz_micro_step_view` com `step_id`.

## Não-objetivos
- Não remover/adicionar perguntas.
- Não mudar copy de termos, preços ou submit.
- Não tocar em outros componentes / rotas.

## Validação
- Smoke manual: home (universal), página de Elétrica (contextual), página de Reparo MacBook (terms 300/90), Informática (pacotes), fast-path com prefil completo.
- `bunx vitest run src/components/CityQuickChips.test.tsx src/components/MobileStickyCTA.test.tsx` (sanity).
- Inspeção visual no preview em 887×1033 (viewport atual) e mobile 375.

## Próximas rodadas (não nesta)
1. Bairros curados (Batel, Água Verde, Lindóia, Bigorrilho, Centro CWB; Centro/Afonso Pena SJP; Centro/Weissópolis Pinhais).
2. Cases B2B públicos com filtro bairro/tipo + CTA pré-preenchido.
3. Auditoria FAQPage/Service/Breadcrumb do hub Facilities.
4. Reforço de microcopy Pintura (R$ 19,99/m²/demão) e Elétrica (30min / 2h / 24h) em todos os CTAs.
