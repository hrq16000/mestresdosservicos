import { createFileRoute } from "@tanstack/react-router";
import ProblemaNotebookNaoLiga from "@/pages/problemas/NotebookNaoLiga";

export const Route = createFileRoute("/problemas/notebook-nao-liga")({
  component: ProblemaNotebookNaoLiga,
});
