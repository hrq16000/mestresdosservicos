import { createFileRoute } from "@tanstack/react-router";
import RedeWifi from "@/pages/servicos/RedeWifi";

export const Route = createFileRoute("/rede-wifi")({
  component: RedeWifi,
});
