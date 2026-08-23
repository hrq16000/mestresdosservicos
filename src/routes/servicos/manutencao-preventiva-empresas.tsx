import { createFileRoute } from "@tanstack/react-router";
import ManutencaoPreventivaEmpresas from "@/pages/servicos/ManutencaoPreventivaEmpresas";

export const Route = createFileRoute("/servicos/manutencao-preventiva-empresas")({
  component: ManutencaoPreventivaEmpresas,
});
