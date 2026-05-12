import { Helmet } from "react-helmet-async";

interface Props {
  name: string;
  description: string;
  city: string;
  neighborhood?: string;
  url: string;
  service?: string;
  brands?: string[];
}

/**
 * Curated list of brands serviced across all niches.
 * Used to reinforce E-E-A-T and brand-name search relevance.
 */
const DEFAULT_BRANDS = [
  // Eletrodomésticos / Linha branca
  "Brastemp", "Consul", "Electrolux", "Samsung", "LG", "Panasonic", "Midea", "Philco",
  // TV / Eletrônicos
  "Sony", "Philips", "TCL", "AOC", "Hisense", "Toshiba",
  // Climatização
  "Springer", "Carrier", "Fujitsu", "Daikin", "Gree", "Elgin",
  // Informática
  "Dell", "Lenovo", "HP", "Acer", "Apple", "Asus", "Kingston", "Crucial",
  // Redes / CFTV / Segurança
  "Intelbras", "Hikvision", "Dahua", "Giga Security", "Vivotek", "TP-Link", "HDL",
  // Hidráulica
  "Deca", "Docol", "Roca", "Lorenzetti", "Bosch", "Rinnai",
  // Elétrica
  "Schneider", "Siemens", "WEG",
  // Pintura
  "Suvinil", "Coral", "Sherwin-Williams", "Eucatex",
  // Ferramentas
  "Makita", "DeWalt", "Black+Decker", "Milwaukee",
];

/**
 * Injects LocalBusiness + Service JSON-LD for local SEO ranking.
 */
const LocalBusinessSchema = ({ name, description, city, neighborhood, url, service, brands }: Props) => {
  const areaServed = neighborhood
    ? `${neighborhood}, ${city}, PR`
    : `${city}, PR`;

  const brandList = (brands && brands.length > 0 ? brands : DEFAULT_BRANDS).map((b) => ({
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
        image: "https://mestredosservicos.com.br/og-image.jpg",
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