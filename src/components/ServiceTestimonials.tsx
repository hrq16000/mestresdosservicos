import { Star, Quote } from "lucide-react";
import { Helmet } from "@/lib/helmet-compat";

export interface ServiceReview {
  author: string;
  neighborhood?: string;
  city?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO date */
  date: string;
}

interface Props {
  service: string;
  reviews: ServiceReview[];
  /** URL canônica da página onde o bloco aparece — usada no schema Review. */
  pageUrl?: string;
}

/**
 * Bloco de depoimentos com schema Review por item.
 * Pensado para reforçar prova social específica do serviço.
 */
const ServiceTestimonials = ({ service, reviews, pageUrl }: Props) => {
  if (!reviews.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@graph": reviews.map((r, i) => ({
      "@type": "Review",
      "@id": pageUrl ? `${pageUrl}#review-${i + 1}` : undefined,
      itemReviewed: {
        "@type": "Service",
        name: service,
        provider: {
          "@type": "LocalBusiness",
          name: "Mestre dos Serviços",
        },
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      author: { "@type": "Person", name: r.author },
      datePublished: r.date,
      reviewBody: r.text,
    })),
  };

  return (
    <section className="py-16 bg-background" aria-label={`Depoimentos de ${service}`}>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
          O que dizem sobre nosso serviço de {service}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="rounded-xl border border-border/60 bg-card p-5 shadow-card flex flex-col"
            >
              <Quote className="h-5 w-5 text-secondary mb-3" aria-hidden />
              <p className="text-foreground/80 text-sm leading-relaxed mb-4 flex-1">
                "{r.text}"
              </p>
              <div className="flex items-center gap-1 mb-2" aria-label={`${r.rating} de 5 estrelas`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={
                      idx < r.rating
                        ? "h-4 w-4 fill-secondary text-secondary"
                        : "h-4 w-4 text-muted-foreground"
                    }
                  />
                ))}
              </div>
              <div className="text-xs text-foreground/60">
                <strong className="text-foreground/80">{r.author}</strong>
                {r.neighborhood && <> · {r.neighborhood}</>}
                {r.city && <> · {r.city}</>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTestimonials;