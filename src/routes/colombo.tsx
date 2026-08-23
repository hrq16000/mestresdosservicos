import { createFileRoute } from "@tanstack/react-router";
import Colombo from "@/pages/Colombo";

export const Route = createFileRoute("/colombo")({
  component: Colombo,
});
