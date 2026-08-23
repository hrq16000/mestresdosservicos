import { createFileRoute } from "@tanstack/react-router";
import ReparoPlacaVideoPinhais from "@/pages/premium/ReparoPlacaVideoPinhais";

export const Route = createFileRoute("/reparo-placa-de-video-pinhais")({
  component: ReparoPlacaVideoPinhais,
});
