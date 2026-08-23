import { createFileRoute } from "@tanstack/react-router";
import Curitiba from "@/pages/Curitiba";

export const Route = createFileRoute("/curitiba")({
  component: Curitiba,
});
