import { createFileRoute } from "@tanstack/react-router";
import PintorPinhais from "@/pages/servicos/PintorPinhais";

export const Route = createFileRoute("/pintor-pinhais")({
  component: PintorPinhais,
});
