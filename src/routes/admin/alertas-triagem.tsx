import { createFileRoute } from "@tanstack/react-router";
import AlertasTriagem from "@/pages/admin/AlertasTriagem";

export const Route = createFileRoute("/admin/alertas-triagem")({
  component: AlertasTriagem,
  head: () => ({
    meta: [
      { title: "Alertas de triagem — Admin | Mestre dos Serviços" },
      { name: "description", content: "Painel interno de leads da triagem: serviço, sintoma, localidade e status do alerta." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
