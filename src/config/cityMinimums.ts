/**
 * Mínimos por cidade — fonte única de verdade.
 *
 * Briefing do proprietário em 31/12/2026 (prevalece sobre a copy das páginas):
 * - Colombo: mínimo R$ 500 para QUALQUER serviço, inclusive "só o diagnóstico
 *   de uma TV" ou "arrumar um PC".
 * - Piraquara: mínimo R$ 300, independente do serviço.
 * - Nenhum outro município tem mínimo próprio: o piso continua sendo o
 *   mínimo/visita do motor de fixações (R$ 99,99).
 *
 * Emergência/plantão NÃO é oferecido em Colombo nem em Piraquara — o atendimento
 * acontece conforme disponibilidade/agendamento.
 *
 * Este arquivo é configuração de front-end: não toca em banco, migrations ou
 * funções de servidor. Funil (quiz modal + /orcamento-quiz), páginas de cidade
 * e termos devem consumir daqui em vez de duplicar os números.
 */

/** Pisos por cidade em centavos, indexados pelo slug normalizado. */
export const CITY_MINIMUMS_CENTS: Record<string, number> = {
  colombo: 50000,
  piraquara: 30000,
};

/** Cidades onde não oferecemos emergência/plantão em nenhum horário. */
export const NO_EMERGENCY_CITY_SLUGS: readonly string[] = ["colombo", "piraquara"];

/** Normaliza nome de cidade para slug: minúsculas, sem acentos nem pontuação. */
export function citySlug(city: string | null | undefined): string {
  return (city ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Mínimo da cidade em centavos; 0 quando a cidade não tem piso próprio. */
export function cityMinimumCents(city: string | null | undefined): number {
  return CITY_MINIMUMS_CENTS[citySlug(city)] ?? 0;
}

/** True quando a cidade não tem atendimento de emergência. */
export function cityHasNoEmergency(city: string | null | undefined): boolean {
  return NO_EMERGENCY_CITY_SLUGS.includes(citySlug(city));
}

/** Aplica o piso da cidade a um valor calculado (o maior dos dois vale). */
export function applyCityMinimum(cents: number, city: string | null | undefined): number {
  return Math.max(cents, cityMinimumCents(city));
}

/**
 * Motivo textual do piso da cidade, para exibir antes do envio.
 * Null quando o valor já está acima do mínimo da cidade.
 */
export function cityMinimumNotice(
  cents: number,
  city: string | null | undefined,
  format: (cents: number) => string,
): string | null {
  const minimum = cityMinimumCents(city);
  if (!minimum || cents >= minimum) return null;
  const name = (city ?? "").trim() || "esta cidade";
  return `Em ${name} o mínimo é ${format(minimum)} para qualquer serviço. O valor abaixo sobe para ${format(minimum)}.`;
}

/**
 * Regra 8 do briefing de 31/12/2026 — fora do horário comercial.
 * Horário comercial = o publicado no NAP/rodapé: segunda a sábado, 08h–20h.
 */
export const COMMERCIAL_HOURS_COPY = "segunda a sábado, das 08h às 20h";

/** Fora do horário comercial o piso sobe para R$ 500. */
export const OUT_OF_HOURS_MINIMUM_CENTS = 50000;

/** Condição explícita: sem insumos/peças no local, não há atendimento noturno. */
export const OUT_OF_HOURS_NOTICE =
  `Fora do horário comercial (${COMMERCIAL_HOURS_COPY}) o mínimo é ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(OUT_OF_HOURS_MINIMUM_CENTS / 100)}, e só atendemos se houver insumos/peças para resolver o problema no momento.`;
