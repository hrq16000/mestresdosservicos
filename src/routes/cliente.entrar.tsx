import { createFileRoute } from "@tanstack/react-router";
import ClienteLogin from "@/pages/cliente/ClienteLogin";

export const Route = createFileRoute("/cliente/entrar")({
  head: () => ({
    meta: [
      { title: "Área do cliente | Mestre dos Serviços" },
      { name: "description", content: "Entre com seu WhatsApp e acompanhe suas ordens de serviço." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Área do cliente | Mestre dos Serviços" },
      { property: "og:description", content: "Acompanhe suas ordens de serviço e triagens." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClienteLogin,
});
