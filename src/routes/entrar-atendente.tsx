import { createFileRoute } from "@tanstack/react-router";
import AtendenteLogin from "@/pages/atendente/AtendenteLogin";

export const Route = createFileRoute("/entrar-atendente")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Entrada do atendente | Mestre dos Serviços" },
      { name: "description", content: "Acesso restrito dos atendentes às ordens de serviço atribuídas." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Entrada do atendente | Mestre dos Serviços" },
      { property: "og:description", content: "Acesso restrito dos atendentes às ordens de serviço atribuídas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AtendenteLogin,
});