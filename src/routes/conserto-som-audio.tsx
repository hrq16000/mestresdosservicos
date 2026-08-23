import { createFileRoute } from "@tanstack/react-router";
import ConsertoSomAudio from "@/pages/equipamentos/ConsertoSomAudio";

export const Route = createFileRoute("/conserto-som-audio")({
  component: ConsertoSomAudio,
});
