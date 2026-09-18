import { createFileRoute } from "@tanstack/react-router";
import ClientesPanel from "@/pages/admin/ClientesPanel";

export const Route = createFileRoute("/admin/clientes")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Clientes | Painel Mestre dos Serviços" },
      { name: "description", content: "Quem já abriu ordem de serviço e o andamento de cada protocolo." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Clientes | Painel" },
      { property: "og:description", content: "Quem já abriu ordem de serviço e o andamento de cada protocolo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClientesPanel,
});
