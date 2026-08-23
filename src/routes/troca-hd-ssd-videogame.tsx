import { createFileRoute } from "@tanstack/react-router";
import TrocaHDSSDConsole from "@/pages/equipamentos/TrocaHDSSDConsole";

export const Route = createFileRoute("/troca-hd-ssd-videogame")({
  component: TrocaHDSSDConsole,
});
