import { createFileRoute } from "@tanstack/react-router";
import MarcaCidade from "@/pages/MarcaCidade";

export const Route = createFileRoute("/marca/$slug")({
  component: MarcaCidade,
});
