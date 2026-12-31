import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { MessageCircle, ClipboardCheck, Wrench, ShieldCheck, Award, Star, FileCheck2, Users, BadgeCheck } from "lucide-react";

interface Props {
  serviceName: string;
  categoriaSlug: string; // tecnico em-eletrica → "tecnico-em-eletrica"
  bairro: string;
  cidade: string;
  bairroSlug: string;
}

const STEPS = [
  { icon: MessageCircle, title: "1. Você chama no WhatsApp", text: "Envie a foto/descrição. Em poucos minutos respondemos com primeiras orientações e dúvidas para diagnóstico." },
  { icon: ClipboardCheck, title: "2. Diagnóstico e orçamento", text: "Visita técnica (R$ 99,99 até 20 min) ou diagnóstico em bancada (R$ 99,99). Orçamento escrito e pré-aprovado antes de iniciar." },
  { icon: Wrench, title: "3. Execução do serviço", text: "Técnico identificado, ferramenta profissional, peças com nota fiscal. Atendimento em domicílio ou retirada/entrega." },
  { icon: ShieldCheck, title: "4. Garantia escrita de 90 dias", text: "Conforme CDC, garantia mínima de 90 dias em peça e mão de obra. Tudo registrado por escrito no WhatsApp." },
];

const CERTIFICATIONS = [
  { icon: Award, title: "NR-10 / NR-35", subtitle: "Equipe habilitada para serviços em eletricidade e altura.", validity: "Validade 2 anos — reciclagem anual" },
  { icon: FileCheck2, title: "ART CREA-PR", subtitle: "Anotação de Responsabilidade Técnica em projetos elétricos e hidráulicos.", validity: "Por projeto" },
  { icon: BadgeCheck, title: "Empresa formalizada", subtitle: "Nota fiscal eletrônica e contrato em todos os serviços acima de R$ 360.", validity: "Atualizado mensalmente" },
  { icon: Users, title: "Equipe própria", subtitle: "Técnicos identificados, com 5+ anos de experiência média na função.", validity: "Avaliação contínua" },
];

interface Review {
  id: string;
  author_name: string;
  rating: number;
  review_text: string;
  bairro_slug: string | null;
  cidade: string | null;
  created_at: string;
}

const LocalTrustSections = ({ serviceName, categoriaSlug, bairro, cidade, bairroSlug }: Props) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      // Avaliações por categoria, prioridade para bairro/cidade locais
      const { data } = await supabase
        .from("construction_reviews")
        .select("id,author_name,rating,review_text,bairro_slug,cidade,created_at")
        .eq("categoria_slug", categoriaSlug)
        .eq("is_approved", true)
        .eq("is_published", true)
        .eq("is_blocked", false)
        .order("created_at", { ascending: false })
        .limit(20);
      if (cancel) return;
      const list = (data ?? []) as Review[];
      // Ordena por relevância: mesmo bairro > mesma cidade > demais
      list.sort((a, b) => {
        const ai = a.bairro_slug === bairroSlug ? 0 : a.cidade === cidade ? 1 : 2;
        const bi = b.bairro_slug === bairroSlug ? 0 : b.cidade === cidade ? 1 : 2;
        return ai - bi;
      });
      setReviews(list.slice(0, 6));
      setLoading(false);
    })();
    return () => {
      cancel = true;
    };
  }, [categoriaSlug, bairroSlug, cidade]);

  const ratingAvg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1)
      : null;

  return (
    <>
      {/* Como funciona */}
      <section className="py-12 bg-background border-t border-border/40">
        <div className="container max-w-5xl">
          <div className="text-center mb-8">
            <span className="inline-block bg-secondary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
              Atendimento transparente
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Como funciona o atendimento de {serviceName} em {bairro}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
              Do primeiro contato à garantia: 4 etapas claras, com preço, prazo e responsável definidos por escrito.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STEPS.map((s) => (
              <li key={s.title} className="flex gap-4 bg-muted/40 border border-border/50 rounded-2xl p-5">
                <div className="shrink-0 h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Certificações */}
      <section className="py-12 bg-muted/30 border-t border-border/40">
        <div className="container max-w-5xl">
          <div className="text-center mb-8">
            <span className="inline-block bg-secondary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
              Confiança
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Certificações, garantia e responsabilidade técnica
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
              Trabalhamos dentro das normas (NBR 5410, NR-10), com nota fiscal e garantia escrita conforme o Código de Defesa do Consumidor.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="bg-background border border-border rounded-2xl p-5 hover:shadow-md transition-shadow">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">{c.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">{c.subtitle}</p>
                <p className="text-[11px] text-primary font-medium">{c.validity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliações filtradas por bairro × especialidade */}
      <section className="py-12 bg-background border-t border-border/40">
        <div className="container max-w-5xl">
          <div className="text-center mb-8">
            <span className="inline-block bg-secondary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
              O que dizem em {bairro}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Avaliações de {serviceName} em {bairro}, {cidade}
            </h2>
            {ratingAvg && (
              <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
                <Star className="h-4 w-4 fill-secondary text-secondary" />
                <span className="font-semibold text-foreground">{ratingAvg}/5</span>
                <span>· {reviews.length} avaliação(ões) aprovada(s)</span>
              </p>
            )}
          </div>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-40 bg-muted/40 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center bg-muted/40 border border-border/50 rounded-2xl p-8">
              <p className="text-muted-foreground text-sm">
                Ainda não há avaliações publicadas para esta combinação. Seja o primeiro a avaliar nosso serviço de {serviceName.toLowerCase()} em {bairro} pelo WhatsApp após o atendimento.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((r) => (
                <article key={r.id} className="bg-muted/30 border border-border/50 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <strong className="text-sm text-foreground">{r.author_name}</strong>
                    <div className="flex items-center gap-0.5" aria-label={`${r.rating} de 5 estrelas`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`h-3.5 w-3.5 ${n <= r.rating ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.review_text}</p>
                  {(r.bairro_slug || r.cidade) && (
                    <p className="text-[11px] text-primary mt-2 font-medium">
                      {r.bairro_slug === bairroSlug ? `Cliente em ${bairro}` : r.cidade ? `Cliente em ${r.cidade}` : ""}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default LocalTrustSections;
