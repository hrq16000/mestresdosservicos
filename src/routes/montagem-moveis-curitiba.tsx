import { createFileRoute } from "@tanstack/react-router";
import MontagemMoveisCuritiba from "@/pages/servicos/MontagemMoveisCuritiba";

export const Route = createFileRoute("/montagem-moveis-curitiba")({
  component: MontagemMoveisCuritiba,
});
