import { createFileRoute } from "@tanstack/react-router";
import PintorColombo from "@/pages/servicos/PintorColombo";

export const Route = createFileRoute("/pintor-colombo")({
  component: PintorColombo,
});
