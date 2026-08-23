import { createFileRoute } from "@tanstack/react-router";
import CFTVPinhais from "@/pages/servicos/CFTVPinhais";

export const Route = createFileRoute("/cftv-pinhais")({
  component: CFTVPinhais,
});
