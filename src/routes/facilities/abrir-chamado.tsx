import { createFileRoute } from "@tanstack/react-router";
import B2BIntake from "@/pages/facilities/B2BIntake";

export const Route = createFileRoute("/facilities/abrir-chamado")({
  component: B2BIntake,
  head: () => ({ meta: [
    { title: "Abrir Chamado B2B | Mestre dos Serviços" },
    { name: "description", content: "Informe objetivo, serviço, prazo e local do atendimento empresarial." },
    { property: "og:title", content: "Abrir Chamado B2B | Mestre dos Serviços" },
    { property: "og:description", content: "Informe objetivo, serviço, prazo e local do atendimento empresarial." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});
