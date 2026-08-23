import { createFileRoute } from "@tanstack/react-router";
import MontagemMoveis from "@/pages/servicos/MontagemMoveis";

export const Route = createFileRoute("/montagem-moveis")({
  component: MontagemMoveis,
});
