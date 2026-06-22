/**
 * Pacotes de Informática usados pelo WhatsAppQuizDialog e por projectSpec.
 * Mantido em arquivo de dados para permitir lazy-load do quiz sem puxar todo
 * o componente quando apenas as labels/textos forem necessários.
 */
export const INFORMATICA_PACKAGES = [
  {
    id: "orcamento-wpp",
    label: "Orçamento + agendamento pelo WhatsApp (grátis)",
    body:
      "Atendimento direto com o técnico pelo WhatsApp: você descreve o que precisa com fotos/vídeo, recebe a faixa de preço e já combina dia e horário no mesmo chat. O orçamento é 100% gratuito e sem compromisso — só fecha se concordar.",
  },
  {
    id: "avulso",
    label: "Avulso — a partir de R$ 99,99 (até 30 minutos)",
    body:
      "Atendimento avulso: visita técnica a partir de R$ 99,99 por até 30 minutos. Tempo adicional cobrado proporcionalmente. Ideal para tarefas pontuais (instalação de programa, configuração rápida, ajuste de rede).",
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
