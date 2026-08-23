import { createFileRoute } from "@tanstack/react-router";
import SobreEletrica from "@/pages/sobre/SobreEletrica";

export const Route = createFileRoute("/sobre-eletrica")({
  component: SobreEletrica,
});
