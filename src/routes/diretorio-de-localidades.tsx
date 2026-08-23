import { createFileRoute } from "@tanstack/react-router";
import DiretorioLocalidades from "@/pages/DiretorioLocalidades";

export const Route = createFileRoute("/diretorio-de-localidades")({
  component: DiretorioLocalidades,
});
