import { createFileRoute } from "@tanstack/react-router";
import ConsertoVideoGame from "@/pages/equipamentos/ConsertoVideoGame";

export const Route = createFileRoute("/conserto-video-game")({
  component: ConsertoVideoGame,
});
