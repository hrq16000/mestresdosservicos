import { createFileRoute } from "@tanstack/react-router";
import EncanadorCuritiba from "@/pages/servicos/EncanadorCuritiba";

export const Route = createFileRoute("/encanador-curitiba")({
  component: EncanadorCuritiba,
});
