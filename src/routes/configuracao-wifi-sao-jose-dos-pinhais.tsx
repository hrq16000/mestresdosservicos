import { createFileRoute } from "@tanstack/react-router";
import ConfiguracaoWifiCidade from "@/pages/servicos/ConfiguracaoWifiCidade";

export const Route = createFileRoute("/configuracao-wifi-sao-jose-dos-pinhais")({
  component: ConfiguracaoWifiCidade,
});
