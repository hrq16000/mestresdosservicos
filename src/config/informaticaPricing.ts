/** Sessão de informática, distinta da visita e das frações de fixações. */
import { formatInstallationCents } from "@/lib/installationQuote";
export const INFORMATICA_PRICING = { blockMinutes: 20, blockCents: 9999, maxMinutes: 120, looseCapCents: 59999, packageCents: 29999 } as const;
export function estimateInformatica(minutes: number, mode: "avulso" | "pack2h") {
  const p = INFORMATICA_PRICING;
  if (!Number.isSafeInteger(minutes) || minutes <= 0 || minutes > p.maxMinutes) return null;
  return mode === "pack2h" ? p.packageCents : Math.min(p.looseCapCents, p.blockCents + (Math.ceil(minutes / p.blockMinutes) - 1) * 10000);
}
export const INFORMATICA_LOOSE_COPY = `Avulso: ${formatInstallationCents(INFORMATICA_PRICING.blockCents)} por fração de ${INFORMATICA_PRICING.blockMinutes} min, limitado a 2 horas (até ${formatInstallationCents(INFORMATICA_PRICING.looseCapCents)}).`;
export const INFORMATICA_PACKAGE_COPY = `Pacote por objetivo combinado e aceito antes: ${formatInstallationCents(INFORMATICA_PRICING.packageCents)} fixos por até 2 horas, mesmo que leve apenas 20 min. Teto de ${formatInstallationCents(INFORMATICA_PRICING.packageCents)}; peças à parte.`;