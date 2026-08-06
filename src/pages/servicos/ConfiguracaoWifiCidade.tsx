import { Navigate, useLocation } from "react-router-dom";
import { Wifi } from "lucide-react";
import TVServicePageTemplate from "@/components/TVServicePageTemplate";
import { findCidade } from "@/data/tvServicoCidades";
import {
  WIFI_GALLERY,
  WIFI_PRICES,
  wifiFaqsFor,
  waMessageFor,
} from "@/data/tvServicoContent";

export default function ConfiguracaoWifiCidade() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/configuracao-wifi-/, "").replace(/\/$/, "");
  const info = findCidade(slug);
  if (!info || info.slug === "curitiba") return <Navigate to="/configuracao-wifi-curitiba" replace />;

  return (
    <TVServicePageTemplate
      slug={`configuracao-wifi-${info.slug}`}
      serviceType="Configuração de Wi-Fi"
      serviceTitle={`Configuração de Wi-Fi em ${info.name}`}
      metaTitle={`Configuração de Wi-Fi em ${info.name} | Roteador, Mesh e Cabeamento | R$ 99,99`}
      metaDescription={`Instalação e configuração de Wi-Fi em ${info.name}: roteador, mesh, repetidor e cabeamento estruturado. Corrige internet lenta e Smart TV sem conexão. A partir de R$ 99,99. WhatsApp (41) 99745-2053.`}
      city={info.name}
      icon={Wifi}
      heroHighlight="Roteador, mesh e cabeamento — a partir de R$ 99,99"
      heroSubtitle={`Corrigimos internet lenta, Wi-Fi que não alcança cômodos, Smart TV que não conecta e apps travando em ${info.regionDescription}. Medimos sinal em cada ambiente antes de propor solução.`}
      priceTable={WIFI_PRICES}
      priceFootnote="Equipamentos (roteador, mesh, cabo, patch panel) orçados à parte ou fornecidos pelo cliente."
      faqs={wifiFaqsFor(info.name)}
      breadcrumbParentName="Informática"
      breadcrumbParentUrl="/informatica-curitiba"
      waMessage={waMessageFor("configuração de Wi-Fi", info.name)}
      gallery={WIFI_GALLERY}
      showNetworkPeripherals
      aggregate={{ rating: "4.9", count: "96" }}
      finalCtaTitle={`Atendimento no mesmo dia em ${info.name}`}
    />
  );
}