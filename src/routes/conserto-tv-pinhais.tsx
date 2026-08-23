import { createFileRoute } from "@tanstack/react-router";
import ConsertoTVPinhais from "@/pages/equipamentos/ConsertoTVPinhais";

export const Route = createFileRoute("/conserto-tv-pinhais")({
  component: ConsertoTVPinhais,
});
