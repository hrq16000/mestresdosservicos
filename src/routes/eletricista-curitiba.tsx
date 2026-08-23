import { createFileRoute } from "@tanstack/react-router";
import EletricistaCuritiba from "@/pages/servicos/EletricistaCuritiba";

export const Route = createFileRoute("/eletricista-curitiba")({
  component: EletricistaCuritiba,
});
