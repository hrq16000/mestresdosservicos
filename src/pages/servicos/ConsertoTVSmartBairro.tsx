import { Navigate, useParams } from "@/lib/router-compat";
import { Tv } from "lucide-react";
import TVServicePageTemplate from "@/components/TVServicePageTemplate";
import {
  findCidade,
  TV_SMART_BAIRROS_POR_CIDADE,
  bairroLabel,
} from "@/data/tvServicoCidades";
import {
  TV_BRANDS,
  TV_SMART_GALLERY,
  TV_SMART_PRICES,
  tvSmartFaqsFor,
  waMessageFor,
} from "@/data/tvServicoContent";

export default function ConsertoTVSmartBairro() {
  const { cidade, bairro } = useParams<{ cidade: string; bairro: string }>();
  const info = findCidade(cidade);
  const bairros = info ? TV_SMART_BAIRROS_POR_CIDADE[info.slug] ?? [] : [];
  if (!info || !bairro || !bairros.includes(bairro)) {
    return <Navigate to={info ? `/conserto-tv-smart-${info.slug}` : "/conserto-tv-smart-curitiba"} replace />;
  }

  const bairroName = bairroLabel(bairro);
  const nearby = bairros.filter((b) => b !== bairro).slice(0, 6);

  return (
    <TVServicePageTemplate
      slug={`conserto-tv-smart-${bairro}-${info.slug}`}
      serviceType="Conserto de TV Smart"
      serviceTitle={`Conserto de TV Smart em ${bairroName}, ${info.name}`}
      metaTitle={`Conserto de TV Smart no ${bairroName} (${info.name}) | Diagnóstico R$ 99,99`}
      metaDescription={`Assistência técnica de TV Smart em ${bairroName}, ${info.name}. Samsung, LG, Sony, TCL. Domicílio no mesmo dia. Mão de obra a partir de R$ 299,99. Garantia 90 dias.`}
      city={info.name}
      neighborhood={bairroName}
      icon={Tv}
      heroHighlight="Domicílio no mesmo dia — diagnóstico R$ 99,99"
      heroSubtitle={`Técnico próprio atendendo ${bairroName} e bairros vizinhos em ${info.name}. TV Smart LED, QLED, OLED e Mini-LED até 85". Envie foto/vídeo do defeito pelo WhatsApp para parecer técnico gratuito antes da visita.`}
      priceTable={TV_SMART_PRICES}
      priceFootnote="Peças orçadas à parte conforme modelo. Sem conserto viável, você paga apenas os R$ 99,99 do diagnóstico."
      faqs={tvSmartFaqsFor(bairroName, info.name)}
      brands={TV_BRANDS}
      breadcrumbParentName={`Conserto de TV Smart em ${info.name}`}
      breadcrumbParentUrl={`/conserto-tv-smart-${info.slug}`}
      waMessage={waMessageFor("conserto de TV Smart", info.name, bairroName)}
      gallery={TV_SMART_GALLERY}
      aggregate={{ rating: "4.9", count: "48" }}
      relatedLinks={nearby.map((b) => ({
        label: `TV Smart em ${bairroLabel(b)}`,
        to: `/conserto-tv-smart-bairro/${info.slug}/${b}`,
      }))}
      finalCtaTitle={`Técnico em ${bairroName} hoje mesmo`}
    />
  );
}