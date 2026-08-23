import { createFileRoute } from "@tanstack/react-router";
import ConfiguracaoWifiCuritiba from "@/pages/servicos/ConfiguracaoWifiCuritiba";

export const Route = createFileRoute("/configuracao-wifi-curitiba")({
  component: ConfiguracaoWifiCuritiba,
});
