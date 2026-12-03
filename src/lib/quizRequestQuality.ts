/** Validação local: nenhum detalhe pessoal é enviado ao núcleo compartilhado. */
export const hasRequestDescription = (value: string) => value.trim().length >= 5;

type RequestField = "service" | "problem" | "urgency" | "propertyType" | "city" | "neighborhood";
type Missing =
  | { field: "service" | "problem"; step: 1 }
  | { field: "urgency" | "propertyType" | "city" | "neighborhood"; step: 2; substep: 0 | 1 };
const required: readonly Missing[] = [
  { field: "service", step: 1 },
  { field: "problem", step: 1 },
  { field: "urgency", step: 2, substep: 0 },
  { field: "propertyType", step: 2, substep: 1 },
  { field: "city", step: 2, substep: 1 },
  { field: "neighborhood", step: 2, substep: 1 },
];
export function firstMissingQuizField(valid: Record<RequestField, boolean>): Missing | null {
  return required.find((item) => !valid[item.field]) ?? null;
}
export function joinRequestSections(sections: string[][]): string {
  return sections.map((lines) => lines.filter((line) => line.trim()).map((line) => line.trim()).join("\n"))
    .filter(Boolean).join("\n\n");
}
