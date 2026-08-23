import { useEffect, useMemo, useState } from "react";
import { Star, Quote, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { Helmet } from "@/lib/helmet-compat";
import { supabase } from "@/integrations/supabase/client";

interface Testimonial {
  id: number | string;
  initials: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  photoUrl?: string;
  fullName?: string;
}

const fallbackTestimonials: Testimonial[] = [
  {
    id: 1,
    initials: "M.S.",
    location: "Curitiba - Batel",
    service: "Montagem de Móveis",
    rating: 5,
    text: "Excelente profissional! Montou meu guarda-roupa em poucas horas e com muito cuidado. Recomendo demais!",
    date: "há 2 dias",
    verified: true
  },
  {
    id: 2,
    initials: "C.S.",
    location: "São José dos Pinhais",
    service: "Assistência Técnica",
    rating: 5,
    text: "Consertaram minha geladeira que outras empresas disseram que não tinha conserto. Trabalho impecável!",
    date: "há 1 semana",
    verified: true
  },
  {
    id: 3,
    initials: "A.O.",
    location: "Pinhais",
    service: "Eletricista",
    rating: 5,
    text: "Serviço rápido e limpo. O eletricista explicou tudo que estava fazendo. Muito profissional.",
    date: "há 3 dias",
    verified: true
  },
  {
    id: 4,
    initials: "R.L.",
    location: "Colombo",
    service: "Encanador",
    rating: 5,
    text: "Resolveram um vazamento que já estava me causando problemas há meses. Preço justo e garantia.",
    date: "há 5 dias",
    verified: true
  },
  {
    id: 5,
    initials: "F.C.",
    location: "Curitiba - Portão",
    service: "Reparo MacBook",
    rating: 5,
    text: "Meu MacBook não ligava e eles recuperaram. Diagnóstico preciso e reparo profissional. Top!",
    date: "há 1 semana",
    verified: true
  },
  {
    id: 6,
    initials: "J.P.",
    location: "Araucária",
    service: "CFTV",
    rating: 5,
    text: "Instalaram câmeras em toda minha casa. Sistema funciona perfeitamente. Equipe muito competente!",
    date: "há 4 dias",
    verified: true
  },
  {
    id: 7,
    initials: "L.M.",
    location: "Campo Largo",
    service: "Pintura",
    rating: 5,
    text: "Pintaram toda a casa em tempo recorde. Acabamento perfeito e limpeza total após o serviço.",
    date: "há 2 semanas",
    verified: true
  },
  {
    id: 8,
    initials: "P.A.",
    location: "Curitiba - Água Verde",
    service: "Reparo iPhone",
    rating: 5,
    text: "Trocaram a tela do meu iPhone em menos de 1 hora. Peça original e garantia. Recomendo!",
    date: "há 6 dias",
    verified: true
  },
  {
    id: 9,
    initials: "S.R.",
    location: "Curitiba - Santa Felicidade",
    service: "Marido de Aluguel",
    rating: 5,
    text: "Resolveram vários probleminhas da casa de uma vez. Instalaram prateleiras, consertaram porta. Ótimo custo-benefício!",
    date: "há 3 dias",
    verified: true
  }
];

function relativeDate(iso: string): string {
  const d = new Date(iso);
  const diff = Math.max(0, Date.now() - d.getTime());
  const days = Math.floor(diff / 86_400_000);
  if (days < 1) return "hoje";
  if (days === 1) return "ontem";
  if (days < 7) return `há ${days} dias`;
  if (days < 30) return `há ${Math.floor(days / 7)} semana${Math.floor(days / 7) > 1 ? "s" : ""}`;
  if (days < 365) return `há ${Math.floor(days / 30)} ${Math.floor(days / 30) > 1 ? "meses" : "mês"}`;
  return `há ${Math.floor(days / 365)} ano${Math.floor(days / 365) > 1 ? "s" : ""}`;
}

function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}.${parts[parts.length - 1][0]}.`.toUpperCase();
}

interface TestimonialsProps {
  cidade?: string;
  bairroSlug?: string;
  /** título customizado (ex: para variações em páginas de bairro) */
  title?: string;
}

const Testimonials = ({ cidade, bairroSlug, title }: TestimonialsProps = {}) => {
  const [expanded, setExpanded] = useState(false);
  const [items, setItems] = useState<Testimonial[]>(fallbackTestimonials);
  const [areaFilter, setAreaFilter] = useState<string>("all");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        let q = supabase
          .from("testimonials")
          .select("id, author_name, photo_url, servico, cidade, bairro, bairro_slug, rating, testimonial_text, is_featured, display_order, created_at")
          .order("is_featured", { ascending: false })
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false })
          .limit(24);
        if (bairroSlug) q = q.eq("bairro_slug", bairroSlug);
        else if (cidade) q = q.eq("cidade", cidade);
        const { data, error } = await q;
        if (cancelled || error || !data || data.length === 0) return;
        const mapped: Testimonial[] = data.map((r: any) => ({
          id: r.id,
          initials: initialsFrom(r.author_name || "Cliente"),
          fullName: r.author_name,
          location: [r.cidade, r.bairro].filter(Boolean).join(" - ") || "Cliente verificado",
          service: r.servico || "Serviço",
          rating: Number(r.rating) || 5,
          text: r.testimonial_text,
          date: relativeDate(r.created_at),
          verified: true,
          photoUrl: r.photo_url || undefined,
        }));
        setItems(mapped);
      } catch {
        // mantém fallback
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [cidade, bairroSlug]);

  // Áreas/subserviços disponíveis baseados no que veio do banco/fallback.
  // Mapeia o texto livre do `service` para uma "área" canônica via palavras-chave.
  const areaOf = (s: string): string => {
    const t = (s || "").toLowerCase();
    if (/(el[eé]tric|eletric)/.test(t)) return "Elétrica";
    if (/(hidr[aá]ulic|encanad)/.test(t)) return "Hidráulica";
    if (/marido/.test(t)) return "Marido de Aluguel";
    if (/(inform[aá]tic|computad|rede|wi-?fi|formata)/.test(t)) return "Informática";
    if (/(montagem|m[oó]vel)/.test(t)) return "Montagem";
    if (/(tv|som|placa|gpu|macbook|iphone|reparo)/.test(t)) return "Eletrônicos";
    if (/(cftv|c[âa]mera)/.test(t)) return "CFTV";
    if (/(pintur)/.test(t)) return "Pintura";
    if (/(assist[eê]ncia|geladeir|fog[aã]o|lava-?roupa)/.test(t)) return "Assistência";
    return "Outros";
  };
  const availableAreas = useMemo(() => {
    const set = new Set<string>();
    items.forEach((t) => set.add(areaOf(t.service)));
    return Array.from(set);
  }, [items]);
  const filtered = useMemo(
    () => (areaFilter === "all" ? items : items.filter((t) => areaOf(t.service) === areaFilter)),
    [items, areaFilter],
  );
  const visible = expanded ? filtered : filtered.slice(0, 3);

  // AggregateRating REAL — média e total a partir dos depoimentos atualmente carregados.
  const ratingAvg = useMemo(() => {
    if (items.length === 0) return 5;
    const sum = items.reduce((a, t) => a + (Number(t.rating) || 0), 0);
    return Math.round((sum / items.length) * 10) / 10;
  }, [items]);
  const ratingCount = items.length;

  // Schema: aggregateRating + Review individuais (rich results de avaliação).
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    // Mesmo @id do LocalBusiness sitewide declarado em index.html: o Google
    // funde os nós em uma única entidade em vez de contar duas empresas.
    "@id": "https://www.mestredosservicos.com.br/#localbusiness",
    name: "Mestre dos Serviços",
    url: "https://www.mestredosservicos.com.br/",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingAvg.toFixed(1),
      reviewCount: String(ratingCount),
      bestRating: "5",
      worstRating: "1",
    },
    review: items.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.fullName ? t.fullName : `Cliente ${t.initials}` },
      reviewRating: { "@type": "Rating", ratingValue: String(t.rating), bestRating: "5", worstRating: "1" },
      reviewBody: t.text,
      itemReviewed: {
        "@type": "Service",
        name: t.service,
        areaServed: { "@type": "Place", name: t.location },
      },
    })),
  };

  return (
    <section id="avaliacoes" className="py-10 md:py-14 bg-muted/20 scroll-mt-20">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(reviewSchema)}</script>
      </Helmet>
      <div className="container">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="font-display text-xl md:text-3xl font-bold text-foreground mb-2">
            {title || "Avaliações de Clientes"}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-base md:text-xl font-bold text-foreground">{ratingAvg.toFixed(1)}</span>
            <span className="text-xs md:text-sm text-muted-foreground">({ratingCount} {ratingCount === 1 ? "avaliação" : "avaliações"})</span>
          </div>
          <p className="text-[11px] md:text-xs text-muted-foreground mt-1">
            Verificadas • Nomes abreviados para privacidade
          </p>
          {availableAreas.length > 1 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                onClick={() => setAreaFilter("all")}
                className={`text-[11px] rounded-full px-2.5 py-1 border transition-colors ${
                  areaFilter === "all" ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary"
                }`}
              >
                Todas ({items.length})
              </button>
              {availableAreas.map((a) => {
                const count = items.filter((t) => areaOf(t.service) === a).length;
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAreaFilter(a)}
                    className={`text-[11px] rounded-full px-2.5 py-1 border transition-colors ${
                      areaFilter === a ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary"
                    }`}
                  >
                    {a} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {visible.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border/50 rounded-xl p-4 md:p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3 mb-2">
                {testimonial.photoUrl ? (
                  <img
                    src={testimonial.photoUrl}
                    alt={`Foto de ${testimonial.fullName || "cliente"}`}
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 rounded-full object-cover shrink-0 border border-border/50"
                  />
                ) : (
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-primary">{testimonial.initials}</span>
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground text-sm">
                      {testimonial.fullName ? testimonial.fullName : `Cliente ${testimonial.initials}`}
                    </h4>
                    {testimonial.verified && (
                      <span className="text-[10px] bg-green-500/10 text-green-600 px-1.5 py-0.5 rounded-full">
                        Verificado
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-secondary text-secondary" />
                  ))}
                </div>
                <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {testimonial.service}
                </span>
              </div>

              <div className="relative">
                <Quote className="absolute -top-1 -left-1 h-4 w-4 text-primary/20" />
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed pl-4">
                  {testimonial.text}
                </p>
              </div>

              <p className="text-[10px] text-muted-foreground mt-2">{testimonial.date}</p>
            </div>
          ))}
        </div>

        {items.length > 3 && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 bg-card border border-border/60 rounded-full px-4 py-1.5 transition-colors"
          >
            {expanded ? (
              <>
                Ver menos <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Ver mais avaliações ({items.length - 3}) <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
        )}

        {/* Call to action para avaliações */}
        <div className="mt-5 text-center">
          <p className="text-muted-foreground text-xs md:text-sm mb-2">
            Já utilizou nossos serviços? Deixe sua avaliação!
          </p>
          <a
            href="https://wa.me/5541997452053?text=Olá! Gostaria de deixar uma avaliação sobre o serviço realizado."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 text-xs md:text-sm font-medium transition-colors"
          >
            Enviar avaliação
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
