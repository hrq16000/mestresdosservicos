import { createFileRoute } from "@tanstack/react-router";
import ConfiguracaoWifiCuritiba from "@/pages/servicos/ConfiguracaoWifiCuritiba";

export const Route = createFileRoute("/instalacao-wifi-curitiba")({
  component: ConfiguracaoWifiCuritiba,
});
