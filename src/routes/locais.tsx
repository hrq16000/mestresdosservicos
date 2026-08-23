import { createFileRoute } from "@tanstack/react-router";
import Locais from "@/pages/Locais";

export const Route = createFileRoute("/locais")({
  component: Locais,
});
