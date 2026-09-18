import { createFileRoute } from "@tanstack/react-router";
import PainelAtendente from "@/pages/atendente/PainelAtendente";

export const Route = createFileRoute("/atendente")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Painel do atendente | Mestre dos Serviços" },
      { name: "description", content: "Ordens de serviço atribuídas ao atendente." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Painel do atendente | Mestre dos Serviços" },
      { property: "og:description", content: "Ordens de serviço atribuídas ao atendente." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PainelAtendente,
});
