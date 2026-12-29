import PriceDisclaimer from "@/components/PriceDisclaimer";
import { startingAt } from "@/config/servicePriceCatalog";
import type { ReactNode } from "react";
import { LucideIcon, Check, MapPin, Clock, BadgeDollarSign, ShieldCheck, Star, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import ServiceStandardBlocks from "./ServiceStandardBlocks";
import WhatsAppFloat from "./WhatsAppFloat";
import LocalBusinessSchema from "./LocalBusinessSchema";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import MidPriceCTA from "./MidPriceCTA";
import EmergencyBanner from "./EmergencyBanner";
import { getServiceCityFaqs, buildFaqPageSchema } from "@/data/serviceCityFaqs";
import type { NicheKey } from "@/data/brandsByNiche";
import { usePriceOverrides } from "@/hooks/usePriceOverrides";
import type { PriceCategory } from "@/config/servicePriceCatalog";
import LocalServiceGallery from "./LocalServiceGallery";
import PageBreadcrumbs from "./PageBreadcrumbs";

interface ServiceLocationPageTemplateProps {
  service: string;
  serviceSlug: string;
  city: string;
  citySlug: string;
  icon: LucideIcon;
  description: string;
  services: string[];
  neighborhoods: string[];
  /** Quando informado, FAQ ganha perguntas de marca + emergência. */
  niche?: NicheKey;
  /** Tabela de preços por item (opcional, competitivo com concorrentes locais). */
  priceTable?: { item: string; price: string; note?: string; duration?: string }[];
  /** Aplica overrides de `service_price_overrides` na tabela de preços. */
  priceCatalogCategory?: PriceCategory;
  /** JSON-LD extras (ex.: Service variants). Injetados como <script type="application/ld+json">. */
  extraSchemas?: Array<Record<string, unknown>>;
  /** Passos numerados "Como funciona". */
  processSteps?: { title: string; description: string }[];
  /** Marcas/fabricantes atendidos. */
  brands?: string[];
  /** Diferenciais competitivos exibidos como cards. */
  differentials?: { title: string; description: string }[];
  /** Depoimentos locais (rating agregado + texto). */
  testimonials?: { name: string; neighborhood?: string; rating?: number; text: string }[];
  /** FAQs adicionais específicas do serviço (mantém as base). */
  extraFaqs?: { q: string; a: string }[];
  /** Bloco extra renderizado no fim do <main> (ex.: links de cluster). */
  extraContent?: ReactNode;
  /**
   * Experiência de campanha (28/12/2026): CTA principal para o cadastro de
   * cadastro, sem CTA/float de WhatsApp, sem avaliações divergentes e com
   * condições do documento docs/operacao/marido-de-aluguel-precos-condicoes.md.
   * Opt-in: páginas sem a prop mantêm o comportamento atual.
   */
  campaignFunnel?: boolean;
  /**
   * Áreas do foco geográfico da campanha (ex.: São José dos Pinhais,
   * Boqueirão e Hauer). Só afeta a copy da experiência de campanha;
   * sem a prop, a copy de área segue a cidade da página.
   */
  campaignFocusAreas?: string[];
  /** Destino do cadastro quando `campaignFunnel` está ativo. */
  funnelHref?: string;
}

const ServiceLocationPageTemplate = ({
  service,
  serviceSlug,
  city,
  citySlug,
  icon: Icon,
  description,
  services,
  neighborhoods,
  niche,
  priceTable,
  priceCatalogCategory,
  processSteps,
  brands,
  differentials,
  testimonials,
  extraFaqs,
  extraSchemas,
  extraContent,
  campaignFunnel = false,
  campaignFocusAreas,
  funnelHref = "/orcamento-quiz",
}: ServiceLocationPageTemplateProps) => {
  const overrides = usePriceOverrides(priceCatalogCategory);
  const mergedPriceTable = priceTable && priceCatalogCategory
    ? priceTable.map((row) => {
        const hit = Object.values(overrides).find((o) => o?.item === row.item);
        return hit
          ? { ...row, price: hit.price ?? row.price, duration: hit.duration ?? row.duration, note: hit.note ?? row.note }
          : row;
      })
    : priceTable;
  const baseFaqs = [
    {
      q: `Quanto custa ${service.toLowerCase()} em ${city}?`,
      a: campaignFunnel
        ? `O mínimo/visita de ${service.toLowerCase()} em ${city} é R$ 99,99 para até 20 minutos (tempo contado de estacionar a finalizar). A visita é abatida/incluída no serviço: o total é o maior valor entre R$ 99,99 e o cálculo do serviço (1 furo só = R$ 99,99 total). O orçamento é grátis somente por escrito, após o cadastro com fotos e detalhes.`
        : `Os serviços de ${service.toLowerCase()} em ${city} começam a partir de R$ 99,99 para atendimentos de até 30 minutos. Para serviços mais complexos, fazemos um orçamento prévio sem compromisso pelo WhatsApp.`,
    },
    {
      q: campaignFunnel
        ? `Como funciona o agendamento da visita?`
        : `Em quanto tempo o profissional chega em ${city}?`,
      a: campaignFunnel
        ? `A visita é agendada após a triagem do cadastro, conforme a disponibilidade da agenda e o foco da campanha. Emergência segue condições próprias, confirmadas por escrito.`
        : `Em ${city} e região, na maioria dos bairros conseguimos enviar um profissional em até 30 minutos para emergências, sujeito à disponibilidade da agenda.`,
    },
    {
      q: campaignFunnel && campaignFocusAreas?.length
        ? `Qual é o foco de atendimento desta campanha?`
        : `Vocês atendem qual região de ${city}?`,
      a: campaignFunnel && campaignFocusAreas?.length
        ? `O foco desta campanha é ${campaignFocusAreas.join(", ")}. A área de atendimento regular do serviço e as condições de emergência seguem as regras gerais, confirmadas por escrito na triagem.`
        : campaignFunnel
          ? `Atendemos ${service.toLowerCase()} em todos os bairros de ${city} e na Região Metropolitana (São José dos Pinhais, Pinhais, Araucária, Campo Largo e Piraquara). Colombo somente para serviços maiores, com mínimo de R$ 500 e agendamento prévio.`
          : `Atendemos ${service.toLowerCase()} em todos os bairros de ${city}, além de toda a Região Metropolitana de Curitiba (São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo).`,
    },
    {
      q: `O serviço tem garantia?`,
      a: `Sim. Todos os serviços de ${service.toLowerCase()} executados em ${city} possuem garantia escrita conforme o Código de Defesa do Consumidor (CDC), com prazo mínimo de 90 dias para serviços duráveis.`,
    },
  ];
  // Combina FAQs base + dinâmicas (marca/emergência) deduplicadas por pergunta.
  const dynamic = niche ? getServiceCityFaqs({ service, city, niche, emergency: true }) : [];
  const extras = extraFaqs ?? [];
  const faqs = [
    ...baseFaqs,
    ...extras.filter((e) => !baseFaqs.some((b) => b.q === e.q)),
    ...dynamic.filter(
      (d) => !baseFaqs.some((b) => b.q === d.q) && !extras.some((e) => e.q === d.q),
    ),
  ];

  const faqSchema = buildFaqPageSchema(faqs);

  const pageUrl = `https://www.mestredosservicos.com.br/${serviceSlug}-${citySlug}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: service, item: `https://www.mestredosservicos.com.br/${serviceSlug}` },
      { "@type": "ListItem", position: 3, name: city, item: pageUrl },
    ],
  };

  const ratingCount = campaignFunnel ? 0 : (testimonials?.length ?? 0);
  const avgRating = ratingCount
    ? (testimonials!.reduce((s, t) => s + (t.rating ?? 5), 0) / ratingCount).toFixed(1)
    : null;
  const reviewSchema = ratingCount
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: service,
        areaServed: { "@type": "City", name: city },
        provider: {
          "@type": "LocalBusiness",
          name: "Mestre dos Serviços",
          url: "https://www.mestredosservicos.com.br",
          // Rating/reviews ficam no LocalBusiness: Service não é tipo válido
          // para review snippets no Google.
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            reviewCount: ratingCount,
            bestRating: "5",
            worstRating: "1",
          },
          review: testimonials!.map((t) => ({
            "@type": "Review",
            author: { "@type": "Person", name: t.name },
            reviewRating: { "@type": "Rating", ratingValue: t.rating ?? 5, bestRating: "5" },
            reviewBody: t.text,
          })),
        },
        url: pageUrl,
      }
    : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        {reviewSchema && (
          <script type="application/ld+json">{JSON.stringify(reviewSchema)}</script>
        )}
        {(extraSchemas ?? []).map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <LocalBusinessSchema
        name={`${service} em ${city} | Mestre dos Serviços`}
        description={description}
        city={city}
        url={`https://www.mestredosservicos.com.br/${serviceSlug}-${citySlug}`}
        service={service}
        niche={niche}
        hideAggregateRating={campaignFunnel}
        hidePublicContact={campaignFunnel}
      />
      <Header hideWhatsAppCtas={campaignFunnel} funnelHref={funnelHref} />
      <main id="main-content" className="flex-1">
        {!campaignFunnel && (
          <div className="container pt-4">
            <EmergencyBanner service={service} city={city} />
          </div>
        )}
        {/* Hero */}
        <section className="bg-hero py-16 md:py-24">
          <div className="container">
            <PageBreadcrumbs
              tone="inverted"
              className="mb-6"
              items={[
                { name: "Início", href: "/" },
                { name: service, href: `/${serviceSlug}` },
                { name: city },
              ]}
            />
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Icon className="h-8 w-8 text-secondary" />
                </div>
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                {service} em {city}
              </h1>
              <p className="text-secondary text-xl font-semibold mb-4">
                Mestre dos Serviços
              </p>
              <p className="text-primary-foreground/80 text-lg mb-8">
                {description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {campaignFunnel ? (
                  <div className="flex flex-col items-center gap-2">
                    <Button asChild variant="hero" size="lg">
                      <Link to={funnelHref}>
                        Pedir orçamento pelo cadastro
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <p className="text-sm text-primary-foreground/80">
                      Mínimo/visita{" "}
                      <strong className="text-primary-foreground">
                        R$ <span className="text-2xl font-extrabold align-baseline">99</span>
                        <span className="text-sm font-bold align-baseline">,99</span>
                      </strong>{" "}
                      até 20 min · orçamento grátis por escrito após o cadastro
                    </p>
                  </div>
                ) : (
                  <WhatsAppCTAButton
                    defaultService={service}
                    defaultCity={city}
                    placement="hero"
                    variant="hero"
                    size="lg"
                    noticeClassName="text-primary-foreground/70"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Breadcrumb SEO */}
        <nav className="bg-muted/30 py-3 border-b border-border/50">
          <div className="container">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground" itemScope itemType="https://schema.org/BreadcrumbList">
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to="/" itemProp="item" className="hover:text-primary">
                  <span itemProp="name">Início</span>
                </Link>
                <meta itemProp="position" content="1" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to={`/${serviceSlug}`} itemProp="item" className="hover:text-primary">
                  <span itemProp="name">{service}</span>
                </Link>
                <meta itemProp="position" content="2" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to={`/${citySlug}`} itemProp="item" className="hover:text-primary">
                  <span itemProp="name">{city}</span>
                </Link>
                <meta itemProp="position" content="3" />
              </li>
            </ol>
          </div>
        </nav>

        {/* Benefits Strip */}
        <section aria-label="Benefícios" className="py-6 bg-background border-b border-border/50">
          <div className="container grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4">
              <BadgeDollarSign className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-foreground">
                  {campaignFunnel ? (
                    <>
                      Mínimo/visita R$ <span className="text-xl font-extrabold">99</span>
                      <span className="text-xs font-bold">,99</span>
                    </>
                  ) : (
                    "Valor inicial R$ 99,99"
                  )}
                </p>
                <p className="text-xs text-muted-foreground">
                  {campaignFunnel
                    ? "Até 20 minutos (de estacionar a finalizar) — visita incluída no serviço, sem somar por cima; material à parte"
                    : "Até 30 minutos de serviço — valor final conforme complexidade, deslocamento e materiais"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4">
              <Clock className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-foreground">{campaignFunnel ? "Visita agendada após triagem" : "Atendimento em até 30 min"}</p>
                <p className="text-xs text-muted-foreground">{campaignFunnel && campaignFocusAreas?.length ? `${campaignFocusAreas.join(" · ")}, conforme agenda` : `${city} e região, conforme agenda`}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-foreground">Garantia conforme CDC</p>
                <p className="text-xs text-muted-foreground">Profissionais verificados</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Serviços de {service} em {city}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50"
                  >
                    <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Como funciona (opcional) */}
        {processSteps && processSteps.length > 0 && (
          <section className="py-16 bg-muted/30" aria-labelledby="processo-heading">
            <div className="container max-w-5xl">
              <h2 id="processo-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
                Como funciona nosso {service.toLowerCase()} em {city}
              </h2>
              <p className="text-center text-muted-foreground mb-8">
                Processo transparente, sem surpresas — do pedido à conclusão.
              </p>
              <ol className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {processSteps.map((step, i) => (
                  <li key={i} className="rounded-2xl border border-border/60 bg-card p-5">
                    <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">
                      {i + 1}
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Tabela de preços por item (opcional) */}
        {mergedPriceTable && mergedPriceTable.length > 0 && (
          <section className="py-16 bg-background" aria-labelledby="precos-heading">
            <div className="container max-w-4xl">
              <h2 id="precos-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
                Valores iniciais — {service} em {city}
              </h2>
              <p className="text-center text-muted-foreground mb-8">
                Valores iniciais por item, apenas para orientação. O valor final varia conforme
                complexidade, deslocamento e materiais, e é confirmado{" "}
                {campaignFunnel
                  ? "por escrito após o cadastro, com fotos e detalhes."
                  : "por WhatsApp após o envio de fotos."}
              </p>
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
                <table className="w-full text-left">
                  <thead className="bg-muted/50 text-sm uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Item / serviço</th>
                      <th className="px-4 py-3">Valor inicial</th>
                      <th className="px-4 py-3 hidden sm:table-cell">Tempo estimado</th>
                      <th className="px-4 py-3 hidden md:table-cell">Observação</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {mergedPriceTable.map((row, i) => (
                      <tr key={i} className="border-t border-border/50">
                        <td className="px-4 py-3 font-medium text-foreground">{row.item}</td>
                        <td className="px-4 py-3 text-primary font-semibold">{startingAt(row.price)}</td>
                        <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{row.duration ?? "—"}</td>
                        <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{row.note ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <PriceDisclaimer className="mt-4 justify-center text-center" />
              <p className="text-xs text-muted-foreground text-center mt-4">
                Valores conforme <Link to="/termos-orcamento" className="underline">Termos de Orçamento</Link>.{" "}
                {campaignFunnel
                  ? "Mínimo/visita: R$ 99,99 (até 20 min), abatida/incluída no serviço — total é o maior entre R$ 99,99 e o cálculo."
                  : "Diagnóstico/visita técnica: R$ 99,99 (até 30 min)."}
              </p>
              <p className="text-center mt-2">
                <Link
                  to={`/tabela-de-precos#${serviceSlug}`}
                  className="inline-flex items-center gap-1 text-sm text-primary font-semibold underline underline-offset-4 hover:text-primary/80"
                >
                  Ver tabela completa de preços por serviço
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </p>
            </div>
          </section>
        )}

        {/* Diferenciais competitivos (opcional) */}
        <ServiceStandardBlocks
          valorInicial="R$ 99,99"
          tempoEstimado={campaignFunnel ? "até 20 min" : "até 30 min"}
          incluso={[
            `Diagnóstico técnico de ${service.toLowerCase()} no local ou em bancada`,
            "Teste funcional e checagem de segurança antes da entrega",
            "Mão de obra do escopo aprovado, com garantia de 90 dias",
            campaignFunnel
              ? "Orçamento por escrito após o cadastro, antes de qualquer execução"
              : "Orçamento por escrito no WhatsApp antes de qualquer execução",
          ]}
          naoIncluso={[
            "Peças e materiais — cobrados à parte após sua aprovação",
            "Serviços em equipamentos lacrados ou em garantia de fábrica",
            "Obras civis, alvenaria, pintura e acabamento",
            "Retrabalho causado por instalação anterior de terceiros",
          ]}
          acrescimos={[
            `Deslocamento fora de ${city} conforme distância`,
            "Urgência fora do horário comercial, feriados e finais de semana",
            "Trabalho em altura, espaço confinado ou necessidade de apoio extra",
          ]}
          observacoes={[
            "Fotos e/ou vídeo do problema são obrigatórios para confirmar o escopo e o valor.",
            campaignFunnel
              ? "O mínimo/visita cobre até 20 minutos, de estacionar a finalizar; tempo adicional é combinado antes de continuar."
              : "O valor inicial cobre até 30 minutos; tempo adicional é informado antes de continuar.",
            campaignFunnel
              ? "Agenda sujeita a disponibilidade do dia — confirmamos horário por escrito após a triagem do cadastro."
              : "Agenda sujeita a disponibilidade do dia — confirmamos horário por WhatsApp.",
          ]}
          regraVisita={`Quando o escopo depende de inspeção (rede elétrica antiga, infiltração, parque com vários equipamentos ou dano estrutural), agendamos visita técnica em ${city} e o orçamento personalizado sai por escrito antes de qualquer execução.`}
          agendamentoHref={campaignFunnel ? funnelHref : "#contato"}
          id="escopo"
        />

        {differentials && differentials.length > 0 && (
          <section className="py-16 bg-muted/40" aria-labelledby="diferenciais-heading">
            <div className="container max-w-5xl">
              <h2 id="diferenciais-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Por que escolher a Mestre dos Serviços em {city}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {differentials.map((d, i) => (
                  <div key={i} className="rounded-2xl border border-border/60 bg-card p-5">
                    <Sparkles className="h-5 w-5 text-secondary mb-2" />
                    <h3 className="font-semibold text-foreground mb-1">{d.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{d.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Marcas atendidas (opcional) */}
        {brands && brands.length > 0 && (
          <section className="py-12 bg-background" aria-labelledby="marcas-heading">
            <div className="container max-w-5xl">
              <h2 id="marcas-heading" className="font-display text-xl md:text-2xl font-bold text-center mb-6">
                Marcas que atendemos em {city}
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {brands.map((b, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-full border border-border/60 bg-muted/50 px-3 py-1.5 text-sm text-foreground"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Depoimentos locais (opcional) */}
        {!campaignFunnel && testimonials && testimonials.length > 0 && (
          <section className="py-16 bg-muted/40" aria-labelledby="depoimentos-heading">
            <div className="container max-w-5xl">
              <h2 id="depoimentos-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
                Clientes em {city} recomendam
              </h2>
              <p className="text-center text-muted-foreground mb-8 flex items-center justify-center gap-1">
                <Star className="h-4 w-4 fill-secondary text-secondary" />
                <strong className="text-foreground">4,9/5</strong> em avaliações verificadas
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {testimonials.map((t, i) => (
                  <figure key={i} className="rounded-2xl border border-border/60 bg-card p-5">
                    <div className="flex gap-0.5 mb-2" aria-label={`Nota ${t.rating ?? 5} de 5`}>
                      {Array.from({ length: t.rating ?? 5 }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <blockquote className="text-sm text-foreground leading-relaxed">"{t.text}"</blockquote>
                    <figcaption className="mt-3 text-xs text-muted-foreground">
                      — {t.name}{t.neighborhood ? `, ${t.neighborhood}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Neighborhoods */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
              {campaignFunnel && campaignFocusAreas?.length
                ? "Foco de atendimento desta campanha"
                : `Bairros Atendidos em ${city}`}
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              {campaignFunnel && campaignFocusAreas?.length
                ? `Nesta campanha, o foco é ${campaignFocusAreas.join(", ")}`
                : `Atendemos ${service.toLowerCase()} em todos os bairros de ${city}`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {(campaignFunnel && campaignFocusAreas?.length ? campaignFocusAreas : neighborhoods).map((neighborhood, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50"
                >
                  <Check className="h-4 w-4 text-secondary" />
                  <span className="text-sm text-foreground">{neighborhood}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RelatedLocalLinks
          service={service}
          serviceSlug={serviceSlug}
          city={city}
          citySlug={citySlug}
          neighborhoods={neighborhoods}
        />

        {/* FAQ */}
        <section className="py-16 bg-background" aria-labelledby="faq-heading">
          <div className="container max-w-3xl">
            <h2 id="faq-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Perguntas frequentes — {service} em {city}
            </h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-border/60 bg-card p-4"
                >
                  <summary className="cursor-pointer font-semibold text-foreground flex justify-between items-center">
                    {f.q}
                    <span className="text-primary transition-transform group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA padrão de meio de página */}
        {!campaignFunnel && <MidPriceCTA service={service} city={city} />}

        {/* CTA Final */}
        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Precisa de {service} em {city}?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              {campaignFunnel ? (
                <>
                  Mínimo/visita{" "}
                  <strong>
                    R$ <span className="text-2xl font-extrabold">99</span>
                    <span className="text-sm font-bold">,99</span>
                  </strong>{" "}
                  (até 20 minutos) · material à parte
                </>
              ) : (
                <>
                  Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)
                </>
              )}
            </p>
            <div className="flex justify-center">
              {campaignFunnel ? (
                <Button asChild variant="default" size="xl">
                  <Link to={funnelHref}>
                    Pedir orçamento pelo cadastro
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <WhatsAppCTAButton
                  defaultService={service}
                  defaultCity={city}
                  placement="final"
                  variant="default"
                  size="xl"
                  noticeClassName="text-secondary-foreground/80"
                />
              )}
            </div>
          </div>
        </section>
        <LocalServiceGallery city={city} count={6} />
        {extraContent}
      </main>
      <Footer hideWhatsAppCtas={campaignFunnel} funnelHref={funnelHref} />
      {!campaignFunnel && <WhatsAppFloat />}
    </div>
  );
};

export default ServiceLocationPageTemplate;

// -----------------------------------------------------------------------------
// RelatedLocalLinks — bloco de malha interna (SEO local).
// Mostra o mesmo serviço em cidades vizinhas e outros serviços na mesma cidade,
// além de âncoras por bairro (ex.: "Elétrica no Batel").
// -----------------------------------------------------------------------------
const RMC_CITIES: { name: string; slug: string }[] = [
  { name: "Curitiba", slug: "curitiba" },
  { name: "São José dos Pinhais", slug: "sao-jose-dos-pinhais" },
  { name: "Pinhais", slug: "pinhais" },
  { name: "Colombo", slug: "colombo" },
  { name: "Araucária", slug: "araucaria" },
  { name: "Campo Largo", slug: "campo-largo" },
];

const RELATED_SERVICES: { label: string; slug: string }[] = [
  { label: "Eletricista", slug: "eletricista" },
  { label: "Encanador / hidráulica", slug: "encanador" },
  { label: "Marido de aluguel", slug: "marido-de-aluguel" },
  { label: "Montagem de móveis", slug: "montagem-moveis" },
  { label: "Assistência técnica", slug: "assistencia-tecnica" },
  { label: "Informática", slug: "informatica" },
  { label: "Pintor", slug: "pintor" },
  { label: "CFTV / câmeras", slug: "cftv" },
];

interface RelatedProps {
  service: string;
  serviceSlug: string;
  city: string;
  citySlug: string;
  neighborhoods: string[];
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const RelatedLocalLinks = ({ service, serviceSlug, city, citySlug, neighborhoods }: RelatedProps) => {
  const otherCities = RMC_CITIES.filter((c) => c.slug !== citySlug);
  const otherServices = RELATED_SERVICES.filter((s) => s.slug !== serviceSlug);
  const topBairros = neighborhoods.slice(0, 12);

  return (
    <section className="py-14 bg-background border-t border-border/60" aria-labelledby="malha-heading">
      <div className="container max-w-5xl">
        <h2 id="malha-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
          Serviços relacionados em {city} e região
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Encontre rapidamente o profissional certo por bairro, cidade ou tipo de serviço.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h3 className="font-semibold text-foreground mb-3">
              {service} nos bairros de {city}
            </h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {topBairros.map((b) => (
                <li key={b}>
                  <Link
                    to={`/${serviceSlug}-${citySlug}#bairro-${slugify(b)}`}
                    className="inline-block rounded-full border border-border/60 bg-muted/40 px-3 py-1 hover:border-primary hover:text-primary"
                  >
                    {service} no {b}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h3 className="font-semibold text-foreground mb-3">
              Outros serviços em {city}
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {otherServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/${s.slug}-${citySlug}`}
                    className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
                  >
                    {s.label} em {city}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h3 className="font-semibold text-foreground mb-3">
              {service} em cidades vizinhas
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {otherCities.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/${serviceSlug}-${c.slug}`}
                    className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
                  >
                    {service} em {c.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
