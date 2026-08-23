import { createFileRoute } from "@tanstack/react-router";
import TabelaPrecos from "@/pages/TabelaPrecos";

export const Route = createFileRoute("/tabela-de-precos")({
  component: TabelaPrecos,
});
