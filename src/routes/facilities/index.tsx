import { createFileRoute } from "@tanstack/react-router";
import Facilities from "@/pages/facilities/Facilities";

export const Route = createFileRoute("/facilities/")({
  component: Facilities,
  head: () => ({ meta: [
    { title: "Facilities e Manutenção Predial | Mestre dos Serviços" },
    { name: "description", content: "Manutenção predial para condomínios, imobiliárias e empresas em Curitiba e região." },
    { property: "og:title", content: "Facilities | Mestre dos Serviços" },
    { property: "og:description", content: "Manutenção predial para condomínios, imobiliárias e empresas em Curitiba e região." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});