/**
 * Service + LocalBusiness JSON-LD para a página de Conserto de TV.
 * Renderizado uma única vez por página (em ConsertoTV.tsx). Validado em
 * src/test/tvRepairSchema.test.ts (estrutura mínima para Rich Results).
 */
import { NAP } from "@/data/nap";

const SERVICE_AREAS = [
  "Curitiba",
  "São José dos Pinhais",
  "Pinhais",
  "Colombo",
  "Araucária",
  "Campo Largo",
  "Piraquara",
];

export const buildTVServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Conserto de TV em Curitiba e Região Metropolitana",
  serviceType: "Conserto de TV LED, OLED, QLED e Smart TV",
  description:
    "Assistência técnica especializada em TVs Samsung, LG, Sony, TCL/Roku, AOC, Philco e Philips. Diagnóstico, troca de placa, T-CON, backlight, fonte e painel. Coleta e entrega em Curitiba e RM.",
  areaServed: SERVICE_AREAS.map((c) => ({ "@type": "City", name: c })),
  provider: {
    "@type": "LocalBusiness",
    name: "Mestre dos Serviços",
    image: "https://www.mestredosservicos.com.br/og-image.jpg",
    telephone: NAP.telephone,
    priceRange: NAP.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Curitiba",
      addressRegion: "PR",
      addressCountry: "BR",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "500",
    },
    url: "https://www.mestredosservicos.com.br/equipamentos/conserto-tv",
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: "99.99",
    availability: "https://schema.org/InStock",
    url: "https://www.mestredosservicos.com.br/equipamentos/conserto-tv",
  },
});

const TVRepairSchema = () => (
  <script type="application/ld+json">
    {JSON.stringify(buildTVServiceSchema())}
  </script>
);

export default TVRepairSchema;
