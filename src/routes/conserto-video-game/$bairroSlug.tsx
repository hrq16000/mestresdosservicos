import { createFileRoute } from "@tanstack/react-router";
import ConsertoVideoGameBairro from "@/pages/equipamentos/ConsertoVideoGameBairro";

export const Route = createFileRoute("/conserto-video-game/$bairroSlug")({
  component: ConsertoVideoGameBairro,
});
