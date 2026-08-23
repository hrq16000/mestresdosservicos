import { createFileRoute } from "@tanstack/react-router";
import SobreInformatica from "@/pages/sobre/SobreInformatica";

export const Route = createFileRoute("/sobre-informatica")({
  component: SobreInformatica,
});
