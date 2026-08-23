import { createFileRoute } from "@tanstack/react-router";
import EncanadorPinhais from "@/pages/servicos/EncanadorPinhais";

export const Route = createFileRoute("/encanador-pinhais")({
  component: EncanadorPinhais,
});
