import { createFileRoute } from "@tanstack/react-router";
import Buscar from "@/pages/Buscar";

export const Route = createFileRoute("/buscar")({
  component: Buscar,
});
