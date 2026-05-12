import { Helmet } from "react-helmet-async";

interface Props {
  name: string;
  description: string;
  city: string;
  neighborhood?: string;
  url: string;
  service?: string;
}

/**
 * Injects LocalBusiness + Service JSON-LD for local SEO ranking.
 */
const LocalBusinessSchema = ({ name, description, city, neighborhood, url, service }: Props) => {
  const areaServed = neighborhood
    ? `${neighborhood}, ${city}, PR`
    : `${city}, PR`;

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
        image: "https://mestredosservicos.com.br/og-image.jpg",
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