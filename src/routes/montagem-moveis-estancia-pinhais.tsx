import { createFileRoute } from "@tanstack/react-router";
import MontagemMoveisEstanciaPinhais from "@/pages/bairros/MontagemMoveisEstanciaPinhais";

export const Route = createFileRoute("/montagem-moveis-estancia-pinhais")({
  component: MontagemMoveisEstanciaPinhais,
});
