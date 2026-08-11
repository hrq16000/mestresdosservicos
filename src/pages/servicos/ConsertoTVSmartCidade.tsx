import { Navigate, useLocation } from "react-router-dom";
import { Tv } from "lucide-react";
import TVServicePageTemplate from "@/components/TVServicePageTemplate";
import { findCidade, TV_SMART_BAIRROS_POR_CIDADE, bairroLabel } from "@/data/tvServicoCidades";
import {
  TV_BRANDS,
  TV_SMART_GALLERY,
  TV_SMART_PRICES,
  tvSmartFaqsFor,
  waMessageFor,
} from "@/data/tvServicoContent";

export default function ConsertoTVSmartCidade() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/conserto-tv-smart-/, "").replace(/\/$/, "");
  const info = findCidade(slug);
  if (!info || info.slug === "curitiba") return <Navigate to="/conserto-tv-smart-curitiba" replace />;

  const bairros = TV_SMART_BAIRROS_POR_CIDADE[info.slug] ?? [];
  return (
    <TVServicePageTemplate
      slug={`conserto-tv-smart-${info.slug}`}
      serviceType="Conserto de TV Smart"
      serviceTitle={`Conserto de TV Smart em ${info.name}`}
      metaTitle={`Conserto de TV Smart em ${info.name} | Domicílio | A partir de R$ 99,99`}
      metaDescription={`Assistência técnica de TV Smart em ${info.name}: Samsung, LG, Sony, TCL. Diagnóstico R$ 99,99 (até 30 min). Mão de obra a partir de R$ 299,99. Garantia 90 dias. WhatsApp (41) 99745-2053.`}
      city={info.name}
      icon={Tv}
      heroHighlight="Diagnóstico em domicílio a partir de R$ 99,99"
      heroSubtitle={`Assistência técnica multimarca em ${info.regionDescription} para TV Smart LED, QLED, OLED e Mini-LED até 85". Envie foto/vídeo do defeito pelo WhatsApp e receba parecer técnico antes da visita.`}
      priceTable={TV_SMART_PRICES}
      priceFootnote="Peças (display, fonte, T-CON, placa principal) orçadas à parte conforme modelo. Sem conserto viável, você paga apenas os R$ 99,99 do diagnóstico."
      faqs={tvSmartFaqsFor(info.name)}
      brands={TV_BRANDS}
      breadcrumbParentName="Assistência Técnica"
      breadcrumbParentUrl="/assistencia-tecnica-curitiba"
      waMessage={waMessageFor("conserto de TV Smart", info.name)}
      gallery={TV_SMART_GALLERY}
      aggregate={{ rating: "4.9", count: "128" }}
      relatedLinks={bairros.slice(0, 8).map((b) => ({
        label: `TV Smart em ${bairroLabel(b)}`,
        to: `/conserto-tv-smart-bairro/${info.slug}/${b}`,
      }))}
    />
  );
}