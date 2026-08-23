import { createFileRoute } from "@tanstack/react-router";
import PintorCuritiba from "@/pages/servicos/PintorCuritiba";

export const Route = createFileRoute("/pintor-curitiba")({
  component: PintorCuritiba,
});
