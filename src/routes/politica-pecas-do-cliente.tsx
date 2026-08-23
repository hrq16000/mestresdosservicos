import { createFileRoute } from "@tanstack/react-router";
import PoliticaPecasCliente from "@/pages/PoliticaPecasCliente";

export const Route = createFileRoute("/politica-pecas-do-cliente")({
  component: PoliticaPecasCliente,
});
