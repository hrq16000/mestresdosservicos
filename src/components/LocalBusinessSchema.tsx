import { Helmet } from "react-helmet-async";
import { ALL_BRANDS, BRANDS_BY_NICHE, getBrandsForNiches, type NicheKey } from "@/data/brandsByNiche";

interface Props {
  name: string;
  description: string;
  city: string;
  neighborhood?: string;
  url: string;
  service?: string;
  brands?: string[];
  /** Filtra marcas pelo nicho (ex: "cftv"). Ignorado se `brands` for passado. */
  niche?: NicheKey;
  /** Combina marcas de vários nichos (ex: página de cidade que cobre múltiplos serviços). */
  niches?: NicheKey[];
}

/** Lista padrão (todas as marcas atendidas em todos os nichos) — fallback. */
const DEFAULT_BRANDS = ALL_BRANDS;

/**
 * Injects LocalBusiness + Service JSON-LD for local SEO ranking.
 */
const LocalBusinessSchema = ({ name, description, city, neighborhood, url, service, brands, niche, niches }: Props) => {
  const areaServed = neighborhood
    ? `${neighborhood}, ${city}, PR`
    : `${city}, PR`;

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
        telephone: "+5541997452053",
        priceRange: "R$ 99,99+",
        foundingDate: "1999",
        slogan: "Especialistas locais desde 1999",
        sameAs: [
          "https://wa.me/5541997452053",
          "https://www.mestredosservicos.com.br",
        ],
        image: "https://www.mestredosservicos.com.br/og-image.jpg",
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
          addressRegion: "PR",
          addressCountry: "BR",
        },
        areaServed: { "@type": "Place", name: areaServed },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "187",
          bestRating: "5",
          worstRating: "1",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "08:00",
          closes: "20:00",
        },
      },
      ...(service
        ? [
            {
              "@type": "Service",
              name: `${service} em ${areaServed}`,
              serviceType: service,
              provider: { "@id": `${url}#business`, "@type": "LocalBusiness", name },
              areaServed: { "@type": "Place", name: areaServed },
              offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                priceCurrency: "BRL",
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: "99.99",
                  priceCurrency: "BRL",
                  description: "A partir de R$ 99,99 por até 30 minutos",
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