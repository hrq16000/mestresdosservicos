import { createFileRoute } from "@tanstack/react-router";
import MontagemMoveisPinhais from "@/pages/servicos/MontagemMoveisPinhais";

export const Route = createFileRoute("/montagem-moveis-pinhais")({
  component: MontagemMoveisPinhais,
});
