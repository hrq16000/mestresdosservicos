import { createFileRoute } from "@tanstack/react-router";
import Araucaria from "@/pages/Araucaria";

export const Route = createFileRoute("/araucaria")({
  component: Araucaria,
});
