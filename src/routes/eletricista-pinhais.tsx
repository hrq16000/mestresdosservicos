import { createFileRoute } from "@tanstack/react-router";
import EletricistaPinhais from "@/pages/servicos/EletricistaPinhais";

export const Route = createFileRoute("/eletricista-pinhais")({
  component: EletricistaPinhais,
});
