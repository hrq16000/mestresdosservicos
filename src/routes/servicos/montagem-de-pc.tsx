import { createFileRoute } from "@tanstack/react-router";
import MontagemDePc from "@/pages/servicos/MontagemDePc";

export const Route = createFileRoute("/servicos/montagem-de-pc")({
  component: MontagemDePc,
});
