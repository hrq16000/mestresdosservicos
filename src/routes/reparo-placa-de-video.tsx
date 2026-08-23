import { createFileRoute } from "@tanstack/react-router";
import ReparoPlacaDeVideo from "@/pages/ReparoPlacaDeVideo";

export const Route = createFileRoute("/reparo-placa-de-video")({
  component: ReparoPlacaDeVideo,
});
