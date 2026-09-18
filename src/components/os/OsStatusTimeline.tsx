import { CheckCircle2, Search, Truck, FlaskConical } from "lucide-react";

export type OsStatus =
  | "recebida"
  | "em_triagem"
  | "em_diagnostico"
  | "coleta_agendada"
  | "em_laboratorio"
  | "enviada_parceiro"
  | "concluida"
  | "cancelada";

export const OS_STATUS_LABEL: Record<OsStatus, string> = {
  recebida: "Recebida",
  em_triagem: "Em triagem",
  em_diagnostico: "Em diagnóstico",
  coleta_agendada: "Coleta agendada",
  em_laboratorio: "Em laboratório",
  enviada_parceiro: "Enviada ao parceiro",
  concluida: "Concluída",
  cancelada: "Cancelada",
};

export const OS_STEPS: { key: OsStatus; label: string; icon: React.ElementType }[] = [
  { key: "recebida", label: "Recebida", icon: CheckCircle2 },
  { key: "em_triagem", label: "Em triagem", icon: Search },
  { key: "coleta_agendada", label: "Coleta agendada", icon: Truck },
  { key: "em_laboratorio", label: "Em laboratório", icon: FlaskConical },
  { key: "concluida", label: "Concluída", icon: CheckCircle2 },
];

/** Status antigos mapeados para a etapa equivalente da linha do tempo atual. */
const LEGACY_RANK: Partial<Record<OsStatus, number>> = { em_diagnostico: 1, enviada_parceiro: 3 };

export function osRank(status: OsStatus): number {
  const i = OS_STEPS.findIndex((s) => s.key === status);
  return i >= 0 ? i : LEGACY_RANK[status] ?? -1;
}

interface Props {
  status: OsStatus;
  compact?: boolean;
}

/** Linha do tempo de status, compartilhada entre a consulta pública e a área do cliente. */
const OsStatusTimeline = ({ status, compact = false }: Props) => {
  if (status === "cancelada") {
    return (
      <p className="text-sm font-medium text-destructive">Atendimento cancelado.</p>
    );
  }
  const current = osRank(status);
  return (
    <ol className={`flex ${compact ? "gap-2" : "gap-3"} overflow-x-auto pb-1`} aria-label="Andamento da ordem de serviço">
      {OS_STEPS.map((step, i) => {
        const done = i <= current;
        const Icon = step.icon;
        return (
          <li key={step.key} className="flex min-w-[88px] flex-1 flex-col items-center gap-1 text-center">
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                done ? "border-primary bg-primary text-primary-foreground" : "border-muted text-muted-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className={`text-[11px] leading-tight ${done ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
              {step.label}
            </span>
            {i === current && <span className="sr-only">etapa atual</span>}
          </li>
        );
      })}
    </ol>
  );
};

export default OsStatusTimeline;
