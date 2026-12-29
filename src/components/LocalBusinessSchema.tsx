import { Helmet } from "@/lib/helmet-compat";
import { ALL_BRANDS, BRANDS_BY_NICHE, getBrandsForNiches, type NicheKey } from "@/data/brandsByNiche";
import { NAP, NAP_OPENING_HOURS_SPEC } from "@/data/nap";

interface Props {
  name: string;
  description: string;
  city: string;
  neighborhood?: string;
  url: string;
  service?: string;
  brands?: string[];
  /** Bairros/cidades cobertos — vira ServiceArea no schema. */
  coverage?: string[];
  /** Filtra marcas pelo nicho (ex: "cftv"). Ignorado se `brands` for passado. */
  niche?: NicheKey;
  /** Combina marcas de vários nichos (ex: página de cidade que cobre múltiplos serviços). */
  niches?: NicheKey[];
  /** Experiência de campanha: omitir nota/contagem sem fonte real única. */
  hideAggregateRating?: boolean;
  /** Experiência de campanha: sem telefone/WhatsApp público nos metadados. */
  hidePublicContact?: boolean;
}

/** Lista padrão (todas as marcas atendidas em todos os nichos) — fallback. */
const DEFAULT_BRANDS = ALL_BRANDS;

/** Coordenadas aproximadas das cidades atendidas (centro do município). */
const CITY_GEO: Record<string, { lat: number; lng: number }> = {
  "curitiba": { lat: -25.4284, lng: -49.2733 },
  "sao jose dos pinhais": { lat: -25.5347, lng: -49.2061 },
  "são josé dos pinhais": { lat: -25.5347, lng: -49.2061 },
  "pinhais": { lat: -25.4451, lng: -49.1923 },
  "colombo": { lat: -25.2917, lng: -49.2236 },
  "araucaria": { lat: -25.5933, lng: -49.4106 },
  "araucária": { lat: -25.5933, lng: -49.4106 },
  "campo largo": { lat: -25.4584, lng: -49.5286 },
  "piraquara": { lat: -25.4419, lng: -49.0625 },
};

/**
 * Injects LocalBusiness + Service JSON-LD for local SEO ranking.
 */
const LocalBusinessSchema = ({ name, description, city, neighborhood, url, service, brands, niche, niches, coverage, hideAggregateRating = false, hidePublicContact = false }: Props) => {
  const areaServed = neighborhood
    ? `${neighborhood}, ${city}, PR`
    : `${city}, PR`;

  const geo = CITY_GEO[city.trim().toLowerCase()] ?? CITY_GEO["curitiba"];
  const geoNode = { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng };
  const serviceAreas = (coverage && coverage.length > 0 ? coverage : [areaServed]).map((a) => ({
    "@type": "Place",
    name: a,
    geo: geoNode,
  }));

  const resolvedBrands = (() => {
    if (brands && brands.length > 0) return brands;
    if (niches && niches.length > 0) return getBrandsForNiches(niches);
    if (niche) return BRANDS_BY_NICHE[niche] || DEFAULT_BRANDS;
    return DEFAULT_BRANDS;
  })();

  const brandList = resolvedBrands.map((b) => ({
    "@type": "Brand",
    name: b,
  }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService", "HomeAndConstructionBusiness"],
        "@id": `${url}#business`,
        name,
        description,
        url,
        ...(hidePublicContact ? {} : { telephone: NAP.telephone }),
        priceRange: NAP.priceRange,
        foundingDate: "1999",
        slogan: "Especialistas locais desde 1999",
        ...(hidePublicContact ? {} : { sameAs: [...NAP.sameAs] }),
        image: NAP.image,
        brand: brandList,
        makesOffer: brandList.map((b) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Assistência técnica ${b.name}`,
            brand: b,
            areaServed: { "@type": "Place", name: areaServed },
          },
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: city,
          addressRegion: NAP.address.addressRegion,
          addressCountry: NAP.address.addressCountry,
        },
        geo: geoNode,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lng}`,
        areaServed: serviceAreas,
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: geoNode,
          geoRadius: "40000",
        },
        currenciesAccepted: "BRL",
        paymentAccepted: "Dinheiro, Pix, Cartão de crédito, Cartão de débito",
        ...(hideAggregateRating
          ? {}
          : {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "187",
                bestRating: "5",
                worstRating: "1",
              },
            }),
        openingHoursSpecification: NAP_OPENING_HOURS_SPEC,
      },
      ...(service
        ? [
            {
              "@type": "Service",
              name: `${service} em ${areaServed}`,
              serviceType: service,
              provider: { "@id": `${url}#business`, "@type": "LocalBusiness", name },
              areaServed: serviceAreas,
              offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                priceCurrency: "BRL",
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: "99.99",
                  priceCurrency: "BRL",
                  description: hidePublicContact
                    ? "Mínimo/visita R$ 99,99 até 20 minutos, visita incluída no serviço"
                    : "A partir de R$ 99,99 por até 30 minutos",
                },
              },
            },
          ]
        : []),
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
      <meta name="geo.region" content="BR-PR" />
      <meta name="geo.placename" content={areaServed} />
    </Helmet>
  );
};

export default LocalBusinessSchema;