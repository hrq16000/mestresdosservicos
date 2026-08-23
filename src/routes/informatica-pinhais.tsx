import { createFileRoute } from "@tanstack/react-router";
import InformaticaPinhais from "@/pages/servicos/InformaticaPinhais";

export const Route = createFileRoute("/informatica-pinhais")({
  component: InformaticaPinhais,
});
