import { createFileRoute } from "@tanstack/react-router";
import ComoEscolherWorkstation from "@/pages/guias/ComoEscolherWorkstation";

export const Route = createFileRoute("/guias/como-escolher-uma-workstation")({
  component: ComoEscolherWorkstation,
});
