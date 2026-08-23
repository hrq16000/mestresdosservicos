import { createFileRoute } from "@tanstack/react-router";
import TermosEletronicos from "@/pages/TermosEletronicos";

export const Route = createFileRoute("/termos-eletronicos-e-informatica")({
  component: TermosEletronicos,
});
