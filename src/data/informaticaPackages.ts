/**
 * Pacotes de Informática usados pelo WhatsAppQuizDialog e por projectSpec.
 * Mantido em arquivo de dados para permitir lazy-load do quiz sem puxar todo
 * o componente quando apenas as labels/textos forem necessários.
 */
import { INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import { BENCH_DIAGNOSIS_NOTE } from "@/config/serviceMinimums";
export const INFORMATICA_PACKAGES = [
  {
    id: "orcamento-wpp",
    label: "Estimativa + agendamento pelo WhatsApp (grátis)",
    body:
      "Atendimento direto com o técnico pelo WhatsApp: você descreve o que precisa com fotos/vídeo, recebe a faixa de preço e já combina dia e horário no mesmo chat. A estimativa por escrito é gratuita — a contratação só acontece com sua aprovação.",
  },
  {
    id: "avulso",
    label: "Avulso — a partir de R$ 99,99 (até 20 minutos)",
    body:
      INFORMATICA_LOOSE_COPY,
  },
  {
    id: "pack2h",
    label: "Pacote previamente combinado até 2 horas — R$ 299,99",
    body:
      INFORMATICA_PACKAGE_COPY,
  },
  {
    id: "coleta",
    label: "Diagnóstico com coleta — R$ 99,99 / R$ 299,99",
    body:
      BENCH_DIAGNOSIS_NOTE,
  },
] as const;

export type InformaticaPackageId = (typeof INFORMATICA_PACKAGES)[number]["id"];
