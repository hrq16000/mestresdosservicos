import { createFileRoute } from "@tanstack/react-router";
import MinhaArea from "@/pages/cliente/MinhaArea";

export const Route = createFileRoute("/cliente/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Meus atendimentos | Mestre dos Serviços" },
      { name: "description", content: "Acompanhe suas ordens de serviço e triagens em tempo real." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Meus atendimentos | Mestre dos Serviços" },
      { property: "og:description", content: "Acompanhe suas ordens de serviço em tempo real." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MinhaArea,
});
