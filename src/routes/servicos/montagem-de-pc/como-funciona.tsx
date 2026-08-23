import { createFileRoute } from "@tanstack/react-router";
import MontagemComoFunciona from "@/pages/servicos/MontagemComoFunciona";

export const Route = createFileRoute("/servicos/montagem-de-pc/como-funciona")({
  component: MontagemComoFunciona,
});
