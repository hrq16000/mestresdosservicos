import { createFileRoute } from "@tanstack/react-router";
import PintorAraucaria from "@/pages/servicos/PintorAraucaria";

export const Route = createFileRoute("/pintor-araucaria")({
  component: PintorAraucaria,
});
