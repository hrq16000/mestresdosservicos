export interface WeeklyRequestGroup {
  week_start: string;
  categoria: string;
  urgencia: string;
  cidade: string;
  total: number;
}

export interface WeeklySummaryItem {
  label: string;
  total: number;
}

export interface WeeklySummaryTotals {
  total: number;
  categories: WeeklySummaryItem[];
  urgencies: WeeklySummaryItem[];
  cities: WeeklySummaryItem[];
}

export interface WeeklySummaryResponse extends WeeklySummaryTotals {
  weekStart: string | null;
  overview: string;
  priorities: string[];
  generatedAt: string;
}

export function normalizeWeeklyUrgencyLabel(label: string): string {
  if (/sem pressa/i.test(label) && /orçamento/i.test(label)) return "Sem urgência, estimativa de valor";
  return label.replace(/orçamento/gi, "estimativa de valor");
}

function summarizeDimension(
  groups: WeeklyRequestGroup[],
  key: "categoria" | "urgencia" | "cidade",
): WeeklySummaryItem[] {
  const totals = new Map<string, number>();
  for (const group of groups) {
    const rawLabel = group[key].trim() || "Não informado";
    const label = key === "urgencia" ? normalizeWeeklyUrgencyLabel(rawLabel) : rawLabel;
    totals.set(label, (totals.get(label) ?? 0) + group.total);
  }
  return Array.from(totals, ([label, total]) => ({ label, total })).sort(
    (a, b) => b.total - a.total || a.label.localeCompare(b.label, "pt-BR"),
  );
}

export function aggregateWeeklyGroups(groups: WeeklyRequestGroup[]): WeeklySummaryTotals {
  return {
    total: groups.reduce((sum, group) => sum + group.total, 0),
    categories: summarizeDimension(groups, "categoria"),
    urgencies: summarizeDimension(groups, "urgencia"),
    cities: summarizeDimension(groups, "cidade"),
  };
}
