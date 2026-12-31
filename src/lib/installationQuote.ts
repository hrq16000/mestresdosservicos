/** Tabela de mão de obra para fixações do Mestre dos Serviços.
 * Valores confirmados pelo proprietário em 05/12/2026; correção de preço
 * do proprietário em 28/12/2026 (prevalece): a visita é abatida/incluída
 * no serviço, nunca somada por cima. Total estimado = maior valor entre
 * o mínimo de R$ 99,99 (até 20 min, seja 5 ou 20 min) e o cálculo do
 * serviço/tempo/adicionais. Ex.: 1 furo só = R$ 99,99 total.
 *
 * Regra de frações confirmada pelo proprietário em 31/12/2026 (prevalece
 * sobre a premissa de 05/12 de arredondar qualquer bloco iniciado):
 * - 1ª fração (até 20 min): R$ 99,99, com o mínimo/visita incluído.
 * - Cada fração inteira adicional de 20 min: R$ 100,00.
 * - Excedente de 1 a 10 min além de uma fração completa: meia fração, R$ 50,00.
 * - Excedente de 11 a 19 min: fração inteira.
 * Ex.: 21–30 min = 99,99 + 50 = R$ 149,99 (30 min = 1 fração e meia);
 * 31–40 min = 2 frações.
 * Arredondamento confirmado pelo proprietário em 31/12/2026: totais com
 * final ,99 (199,99 / 249,99 / 299,99), não 199,98 / 249,98 / 299,97 — por
 * isso cada fração adicional soma R$ 100,00 sobre os R$ 99,99 iniciais.
 * O tempo conta do momento em que o prestador estaciona até finalizar o
 * atendimento; conversa durante a visita conta como tempo de atendimento.
 * Não é orçamento final. Não combina cobrança por furo com cobrança por tempo.
 * Condições: docs/operacao/marido-de-aluguel-precos-condicoes.md
 */
export const INSTALLATION_PRICING = {
  version: "mds-fixacoes-2026-12-31-v1",
  masonryHoleCents: 2000,
  timeBlockMinutes: 20,
  timeBlockCents: 10000,
  /** Meia fração: excedente de 1 a 10 min além de uma fração completa. */
  halfBlockCents: 5000,
  /** Excedente a partir de 11 min já fecha a fração inteira. */
  halfBlockThresholdMinutes: 11,
  /** Mínimo/visita incluída: piso do total estimado (R$ 99,99). */
  minimumVisitCents: 9999,
  suggestedHoles: { rod: 4, smallPicture: 1, largePicture: 2 },
} as const;

export type InstallationItem = keyof typeof INSTALLATION_PRICING.suggestedHoles;
export type InstallationSurface = "masonry" | "concrete" | "drywall" | "other" | "unknown";
export type InstallationLine = {
  item: InstallationItem;
  quantity: number;
  /** Confirmed holes per item; defaults are suggestions, not verified facts. */
  holesPerItem?: number;
};
export type InstallationRequest =
  | { mode: "holes"; surface: InstallationSurface; items: InstallationLine[]; extraHoles?: number }
  | { mode: "time"; minutes: number };
export type InstallationEstimate =
  | { status: "estimate"; mode: "holes"; cents: number; holes: number; version: string }
  | { status: "estimate"; mode: "time"; cents: number; minutes: number; blocks: number; halfFraction: boolean; version: string }
  | { status: "manual"; reason: "unpriced-surface" | "invalid-scope" | "empty-scope"; version: string };

const validInt = (n: number, max: number) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const manual = (reason: Extract<InstallationEstimate, { status: "manual" }>["reason"]): InstallationEstimate =>
  ({ status: "manual", reason, version: INSTALLATION_PRICING.version });

/** Estimativa de mão de obra com o mínimo/visita incluído (piso de
 * R$ 99,99, correção 28/12/2026): materiais, acesso e urgência não são
 * inferidos. Frações de 20 min com meia fração de 1–10 min (31/12/2026).
 * Valor final confirmado por escrito antes da execução.
 */
export function estimateInstallation(request: InstallationRequest): InstallationEstimate {
  const {
    version, masonryHoleCents, timeBlockCents, timeBlockMinutes,
    halfBlockCents, halfBlockThresholdMinutes, minimumVisitCents, suggestedHoles,
  } = INSTALLATION_PRICING;
  if (request.mode === "time") {
    if (!validInt(request.minutes, 1440)) return manual("invalid-scope");
    if (!request.minutes) return manual("empty-scope");
    // A 1ª fração (até 20 min) é o próprio mínimo/visita; só o excedente vira fração.
    const excess = request.minutes - timeBlockMinutes;
    let blocks = 1;
    let halfFraction = false;
    if (excess > 0) {
      blocks += Math.floor(excess / timeBlockMinutes);
      const remainder = excess % timeBlockMinutes;
      if (remainder >= halfBlockThresholdMinutes) blocks += 1;
      else if (remainder > 0) halfFraction = true;
    }
    const cents = minimumVisitCents + (blocks - 1) * timeBlockCents + (halfFraction ? halfBlockCents : 0);
    return { status: "estimate", mode: "time", minutes: request.minutes, blocks, halfFraction, cents, version };
  }
  if (request.surface !== "masonry") return manual("unpriced-surface");
  const extra = request.extraHoles ?? 0;
  if (!validInt(extra, 1000) || !Array.isArray(request.items) || request.items.length > 100) return manual("invalid-scope");
  let holes = extra;
  for (const line of request.items) {
    if (!Object.prototype.hasOwnProperty.call(suggestedHoles, line.item) || !validInt(line.quantity, 1000)) return manual("invalid-scope");
    const perItem = line.holesPerItem ?? suggestedHoles[line.item];
    if (!validInt(perItem, 100) || (line.quantity > 0 && perItem === 0)) return manual("invalid-scope");
    holes += line.quantity * perItem;
  }
  if (!holes) return manual("empty-scope");
  if (holes > 1000) return manual("invalid-scope");
  return { status: "estimate", mode: "holes", holes, cents: Math.max(minimumVisitCents, holes * masonryHoleCents), version };
}

export function formatInstallationCents(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

/** Referência pública: furo é unidade de cálculo; mínimo/visita incluída. */
export const INSTALLATION_PRICE_COPY = `${formatInstallationCents(INSTALLATION_PRICING.masonryHoleCents).replace(/\u00a0/g, " ")}/furo em alvenaria, mínimo de ${formatInstallationCents(INSTALLATION_PRICING.minimumVisitCents).replace(/\u00a0/g, " ")} até ${INSTALLATION_PRICING.timeBlockMinutes} min com visita incluída`;
