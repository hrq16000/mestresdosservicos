import { createFileRoute } from "@tanstack/react-router";
import OutraCidade from "@/pages/OutraCidade";

export const Route = createFileRoute("/outra-cidade")({
  component: OutraCidade,
});
