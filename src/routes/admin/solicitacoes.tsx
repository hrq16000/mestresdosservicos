import { createFileRoute } from "@tanstack/react-router";
import SolicitacoesPanel from "@/pages/admin/SolicitacoesPanel";

export const Route = createFileRoute("/admin/solicitacoes")({
  component: SolicitacoesPanel,
});
