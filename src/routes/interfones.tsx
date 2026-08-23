import { createFileRoute } from "@tanstack/react-router";
import Interfones from "@/pages/Interfones";

export const Route = createFileRoute("/interfones")({
  component: Interfones,
});
