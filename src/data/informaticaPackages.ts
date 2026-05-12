/**
 * Pacotes de Informática usados pelo WhatsAppQuizDialog e por projectSpec.
 * Mantido em arquivo de dados para permitir lazy-load do quiz sem puxar todo
 * o componente quando apenas as labels/textos forem necessários.
 */
export const INFORMATICA_PACKAGES = [
  {
    id: "orcamento-wpp",
    label: "Orçamento via WhatsApp sem compromisso",
    body:
      "Atendimento direto com o técnico pelo WhatsApp. Você descreve o que precisa, recebe o orçamento e só fecha se concordar — confiabilidade e clareza, sem pressão.",
  },
  {
    id: "avulso",
    label: "Avulso — R$ 100,00 a cada 30 minutos",
    body:
      "Atendimento avulso: visita técnica com cobrança a cada 30 minutos a partir de R$ 100,00. Você só paga o tempo realmente trabalhado.",
  },
  {
    id: "pack2h",
    label: "Pacote fechado até 2 horas — R$ 299,00",
    body:
      "Pacote fechado de até 2 horas por R$ 299,00 (peças não inclusas). Ideal para formatação, configuração de rede, limpeza e manutenção preventiva.",
  },
  {
    id: "coleta",
    label: "Diagnóstico com coleta e entrega — a partir de R$ 360,00",
    body:
      "Coleta do equipamento, diagnóstico em bancada e devolução a partir de R$ 360,00. Inclui laudo técnico; orçamento de reparo é informado antes de qualquer execução.",
  },
] as const;

export type InformaticaPackageId = (typeof INFORMATICA_PACKAGES)[number]["id"];
