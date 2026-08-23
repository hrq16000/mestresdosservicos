import { createFileRoute } from "@tanstack/react-router";
import MapaDoSite from "@/pages/MapaDoSite";

export const Route = createFileRoute("/mapa-do-site")({
  component: MapaDoSite,
});
