import { createFileRoute } from "@tanstack/react-router";
import MontagemMoveisCentroPinhais from "@/pages/bairros/MontagemMoveisCentroPinhais";

export const Route = createFileRoute("/montagem-moveis-centro-pinhais")({
  component: MontagemMoveisCentroPinhais,
});
