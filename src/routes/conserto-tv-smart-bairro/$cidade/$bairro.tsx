import { createFileRoute } from "@tanstack/react-router";
import ConsertoTVSmartBairro from "@/pages/servicos/ConsertoTVSmartBairro";

export const Route = createFileRoute("/conserto-tv-smart-bairro/$cidade/$bairro")({
  component: ConsertoTVSmartBairro,
});
