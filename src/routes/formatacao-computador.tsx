import { createFileRoute } from "@tanstack/react-router";
import FormatacaoComputador from "@/pages/servicos/FormatacaoComputador";

export const Route = createFileRoute("/formatacao-computador")({
  component: FormatacaoComputador,
});
