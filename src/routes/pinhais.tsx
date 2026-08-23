import { createFileRoute } from "@tanstack/react-router";
import Pinhais from "@/pages/Pinhais";

export const Route = createFileRoute("/pinhais")({
  component: Pinhais,
});
