/**
 * Pisos por modalidade — fonte única de verdade (briefing do proprietário,
 * 31/12/2026). Complementa `cityMinimums.ts` (cidade e horário).
 *
 * Princípio: o piso efetivo de um atendimento é o MAIOR entre os pisos
 * aplicáveis, e o total é o maior entre o piso efetivo e o cálculo do
 * serviço. A visita é incluída/abatida, nunca somada por cima.
 *
 * Configuração de front-end: não toca em banco, migrations nem servidor.
 */
import {
  cityHasNoEmergency,
  cityMinimumCents,
  OUT_OF_HOURS_MINIMUM_CENTS,
} from "@/config/cityMinimums";
import { INSTALLATION_PRICING } from "@/lib/installationQuote";

/** Serviço rápido genérico (marido/fixações/montagem): R$ 99,99 até 20 min. */
export const QUICK_SERVICE_MINIMUM_CENTS = INSTALLATION_PRICING.minimumVisitCents;

/** Elétrica — itens rápidos, por ponto. */
export const ELECTRICAL_QUICK_POINT_CENTS = 14999;
export const ELECTRICAL_QUICK_ITEMS = ["chuveiro", "tomada", "interruptor", "lâmpada"] as const;
/** Elétrica — demais serviços (ex.: troca de disjuntor), fora de emergência. */
export const ELECTRICAL_OTHER_MINIMUM_CENTS = 30000;
/** Piso geral de emergência. */
export const EMERGENCY_MINIMUM_CENTS = 50000;

/** Orientação técnica de segurança (não é preço). */
export const OUTLET_20A_WIRING_NOTE =
  "Tomada de 20 A exige fiação adequada: bitola mínima de 4 mm², sendo 6 mm² o ideal.";

export type FloorContext = {
  city?: string | null;
  /** Elétrica que NÃO é chuveiro, tomada, interruptor ou lâmpada. */
  electricalNonQuick?: boolean;
  emergency?: boolean;
  outOfHours?: boolean;
};

/** Piso efetivo em centavos: o maior entre todos os pisos aplicáveis. */
export function effectiveMinimumCents(ctx: FloorContext = {}): number {
  const floors = [QUICK_SERVICE_MINIMUM_CENTS, cityMinimumCents(ctx.city)];
  if (ctx.electricalNonQuick) floors.push(ELECTRICAL_OTHER_MINIMUM_CENTS);
  if (ctx.outOfHours) floors.push(OUT_OF_HOURS_MINIMUM_CENTS);
  // Colombo e Piraquara não têm emergência: o piso de emergência não se aplica
  // porque o atendimento emergencial não é oferecido.
  if (ctx.emergency && !cityHasNoEmergency(ctx.city)) floors.push(EMERGENCY_MINIMUM_CENTS);
  return Math.max(...floors);
}

/** Total = maior entre o piso efetivo e o cálculo do serviço. */
export function applyEffectiveMinimum(cents: number, ctx: FloorContext = {}): number {
  return Math.max(cents, effectiveMinimumCents(ctx));
}

/* ───────── Colocar a TV no suporte ───────── */

export const TV_MOUNT = {
  floorCents: 10000,
  /** Até este tamanho (polegadas) vale a alíquota menor. */
  smallMaxInches: 43,
  smallRate: 0.1,
  largeRate: 0.3,
} as const;

export type TvMountEstimate =
  | { status: "estimate"; cents: number; rate: number; floorApplied: boolean }
  | { status: "needs-input" };

/**
 * Colocar a TV no suporte: piso R$ 100; até 43" = 10% do valor da TV; acima
 * de 43" = 30%. Sem polegadas E valor informados não há estimativa — o funil
 * pergunta, nunca presume.
 */
export function estimateTvMount(inches: number, tvValueCents: number): TvMountEstimate {
  if (!Number.isFinite(inches) || !Number.isFinite(tvValueCents) || inches <= 0 || tvValueCents <= 0) {
    return { status: "needs-input" };
  }
  const rate = inches <= TV_MOUNT.smallMaxInches ? TV_MOUNT.smallRate : TV_MOUNT.largeRate;
  const raw = Math.round(tvValueCents * rate);
  return { status: "estimate", cents: Math.max(TV_MOUNT.floorCents, raw), rate, floorApplied: raw < TV_MOUNT.floorCents };
}

export const TV_MOUNT_OPTIONAL_NOTE =
  "Você não é obrigado a contratar a colocação da TV: podemos deixar o suporte instalado e a fiação passada, e você coloca a TV por conta própria.";

/* ───────── Diagnóstico de bancada (eletrônicos / ferramentas) ───────── */

export const BENCH_DIAGNOSIS = {
  simpleCents: 9999,
  fullCents: 29999,
  /** Valor de novo até o qual o diagnóstico simples se aplica. */
  simpleMaxNewValueCents: 30000,
  simpleMaxHours: 24,
} as const;

export type BenchDiagnosisInput = {
  /** Valor estimado do equipamento novo, em centavos. */
  newValueCents: number;
  /** TV, monitor, notebook etc. sempre caem na faixa completa. */
  alwaysFull?: boolean;
  opened?: boolean;
  repairAttempted?: boolean;
  /** Passou de 24h após a coleta. */
  over24h?: boolean;
};

/**
 * R$ 99,99: item de até R$ 300 (novo), não aberto, sem tentativa de reparo,
 * em até 24h após a coleta. Qualquer outra situação: R$ 299,99.
 */
export function benchDiagnosisCents(input: BenchDiagnosisInput): number {
  const simple =
    !input.alwaysFull &&
    !input.opened &&
    !input.repairAttempted &&
    !input.over24h &&
    input.newValueCents > 0 &&
    input.newValueCents <= BENCH_DIAGNOSIS.simpleMaxNewValueCents;
  return simple ? BENCH_DIAGNOSIS.simpleCents : BENCH_DIAGNOSIS.fullCents;
}

export const BENCH_DIAGNOSIS_NOTE =
  "Diagnóstico de bancada: R$ 99,99 para item de até R$ 300 (valor de novo), sem abrir e sem tentativa de reparo, em até 24h após a coleta. R$ 299,99 quando o equipamento é aberto, há tentativa de reparo, vale mais de R$ 300 novo ou passa de 24h após a coleta — TV de qualquer tamanho, monitor, PC e notebook entram nesta faixa. Aprovando o orçamento, você paga somente o reparo. Entregar em mãos não isenta o diagnóstico.";
