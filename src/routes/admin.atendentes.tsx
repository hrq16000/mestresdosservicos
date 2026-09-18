import { createFileRoute } from "@tanstack/react-router";
import AtendentesPanel from "@/pages/admin/AtendentesPanel";

export const Route = createFileRoute("/admin/atendentes")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Atendentes | Painel Mestre dos Serviços" },
      { name: "description", content: "Cadastro e controle de acesso dos atendentes." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Atendentes | Painel" },
      { property: "og:description", content: "Cadastro e controle de acesso dos atendentes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AtendentesPanel,
});
