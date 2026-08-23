import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Star, Quote, Loader2, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";

const CANONICAL = "https://www.mestredosservicos.com.br/depoimentos";

interface Row {
  id: string;
  author_name: string;
  photo_url: string | null;
  servico: string;
  cidade: string | null;
  bairro: string | null;
  rating: number;
  testimonial_text: string;
  created_at: string;
  protocol: string | null;
}

const initials = (n: string) =>
  n
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() + ".")
    .join("");

const Depoimentos = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [bairro, setBairro] = useState("all");
  const [servico, setServico] = useState("all");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("testimonials")
        .select("id,author_name,photo_url,servico,cidade,bairro,rating,testimonial_text,created_at,protocol")
        .eq("is_approved", true)
        .eq("is_published", true)
        .eq("is_blocked", false)
        .eq("publish_authorized", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false })
        .limit(300);
      setRows((data as Row[]) || []);
      setLoading(false);
    })();
  }, []);

  const bairros = useMemo(
    () => Array.from(new Set(rows.map((r) => r.bairro).filter(Boolean) as string[])).sort(),
    [rows]
  );
  const servicos = useMemo(
    () => Array.from(new Set(rows.map((r) => r.servico).filter(Boolean))).sort(),
    [rows]
  );

  const filtered = rows.filter(
    (r) => (bairro === "all" || r.bairro === bairro) && (servico === "all" || r.servico === servico)
  );

  const avg = rows.length ? rows.reduce((a, r) => a + r.rating, 0) / rows.length : 0;

  const jsonLd = rows.length
    ? {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Mestre dos Serviços",
        url: CANONICAL,
        telephone: "+5541997452053",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Curitiba",
          addressRegion: "PR",
          addressCountry: "BR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: avg.toFixed(1),
          reviewCount: rows.length,
          bestRating: 5,
          worstRating: 1,
        },
        review: rows.slice(0, 30).map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.author_name },
          datePublished: r.created_at.slice(0, 10),
          reviewBody: r.testimonial_text,
          reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
          itemReviewed: { "@type": "Service", name: r.servico },
        })),
      }
    : null;

  return (
    <>
      <Helmet>
        <title>Depoimentos de clientes em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Avaliações reais de clientes atendidos em Curitiba, São José dos Pinhais e região. Filtre por bairro e por serviço e veja notas verificadas por Ordem de Serviço."
        />
        <link rel="canonical" href={CANONICAL} />
        {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
      </Helmet>
      <Header />
      <main id="main-content" className="container py-10 max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold">Depoimentos de clientes</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Somente avaliações <strong>aprovadas</strong> e com <strong>autorização de publicação</strong> do cliente.
          Cada uma nasce de uma Ordem de Serviço concluída.
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          <select
            className="h-10 rounded-md border border-border bg-background px-3 text-sm"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            aria-label="Filtrar por bairro"
          >
            <option value="all">Todos os bairros</option>
            {bairros.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-md border border-border bg-background px-3 text-sm"
            value={servico}
            onChange={(e) => setServico(e.target.value)}
            aria-label="Filtrar por serviço"
          >
            <option value="all">Todos os serviços</option>
            {servicos.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {(bairro !== "all" || servico !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setBairro("all");
                setServico("all");
              }}
            >
              Limpar filtros
            </Button>
          )}
        </div>

        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            Nenhum depoimento publicado com esses filtros ainda.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {filtered.map((r) => (
              <article key={r.id} className="rounded-xl border border-border p-5 bg-card">
                <div className="flex items-center gap-3">
                  {r.photo_url ? (
                    <img
                      src={r.photo_url}
                      alt={`Registro real do atendimento de ${r.servico} feito pela equipe Mestre dos Serviços em Curitiba`}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <span className="h-11 w-11 rounded-full bg-muted grid place-items-center text-sm font-semibold">
                      {initials(r.author_name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">{r.author_name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {[r.bairro, r.cidade].filter(Boolean).join(" · ") || "Curitiba"} · {r.servico}
                    </p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-3" aria-label={`Nota ${r.rating} de 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < r.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
                    />
                  ))}
                </div>
                <p className="text-sm mt-3 text-muted-foreground">
                  <Quote className="h-3.5 w-3.5 inline mr-1 opacity-50" />
                  {r.testimonial_text}
                </p>
                {r.protocol && (
                  <p className="text-[11px] text-muted-foreground/70 mt-3">OS {r.protocol} · verificada</p>
                )}
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 rounded-xl border border-border p-6 text-center">
          <p className="font-semibold">Foi atendido por nós?</p>
          <p className="text-sm text-muted-foreground mt-1">
            Deixe sua nota em estrelas — leva menos de 1 minuto.
          </p>
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            <Button asChild>
              <Link to="/avaliar">Avaliar atendimento</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/como-avaliar">
                <MessageCircle className="h-4 w-4 mr-1.5" /> Como avaliar
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default Depoimentos;
