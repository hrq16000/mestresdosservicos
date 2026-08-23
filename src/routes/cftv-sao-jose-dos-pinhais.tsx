import { createFileRoute } from "@tanstack/react-router";
import CFTVSaoJose from "@/pages/servicos/CFTVSaoJose";

export const Route = createFileRoute("/cftv-sao-jose-dos-pinhais")({
  component: CFTVSaoJose,
});
