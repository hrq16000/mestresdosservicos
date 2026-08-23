import { createFileRoute } from "@tanstack/react-router";
import TrocaHDSSDConsole from "@/pages/equipamentos/TrocaHDSSDConsole";

export const Route = createFileRoute("/upgrade-ssd-videogame")({
  component: TrocaHDSSDConsole,
});
