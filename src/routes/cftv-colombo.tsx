import { createFileRoute } from "@tanstack/react-router";
import CFTVColombo from "@/pages/servicos/CFTVColombo";

export const Route = createFileRoute("/cftv-colombo")({
  component: CFTVColombo,
});
