import { createFileRoute } from "@tanstack/react-router";
import CidadesAtendidas from "@/pages/CidadesAtendidas";

export const Route = createFileRoute("/cidades-atendidas")({
  component: CidadesAtendidas,
});
