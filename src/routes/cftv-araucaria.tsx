import { createFileRoute } from "@tanstack/react-router";
import CFTVAraucariaPage from "@/pages/servicos/CFTVAraucaria";

export const Route = createFileRoute("/cftv-araucaria")({
  component: CFTVAraucariaPage,
});
