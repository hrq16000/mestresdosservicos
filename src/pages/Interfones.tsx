import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PhoneCall, MapPin } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { pillarContent } from "@/data/pillarServices";

const Interfones = () => {
  const services = [
    "Instalação de interfone residencial (apartamento e casa)",
    "Troca de monofone com chiado, eco ou microfonia",
    "Conserto de interfone sem áudio ou sem acionar portão",
    "Instalação e reparo de videoporteiro (interfone com vídeo)",
    "Migração para interfone IP com aplicativo no celular",
    "Reparo de central coletiva de condomínio (HDL Centrix, Intelbras TDMI)",
    "Reprogramação de prefixo, senha e nome no display",
    "Troca de fechadura eletromagnética e fecho elétrico do portão",
    "Reparo de fiação rompida, oxidada ou queimada por raio",
    "Instalação de fonte estabilizada e no-break para central",
    "Integração de interfone com câmera CFTV no hall",
    "Manutenção preventiva mensal para condomínios",
    "Plantão 24h para portão que não abre",
    "Atendimento Intelbras, HDL, Amelco, Thevear, Lider, Maxcom, Khronos, Agcom",
    "Atendimento em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo",
  ];

  const relatedLinks = [
    { label: "Alarmes e segurança eletrônica", href: "/alarmes-pilar" },
    { label: "CFTV e câmeras de segurança", href: "/cftv" },
    { label: "Elétrica profissional", href: "/eletrica" },
    { label: "Fechaduras e travas", href: "/fechaduras" },
    { label: "Marido de aluguel", href: "/marido-de-aluguel" },
    { label: "Atendimento em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
    { label: "Atendimento em Pinhais", href: "/pinhais" },
  ];

  const rich = pillarContent["interfones"];

  const bairrosCuritiba = [
    { label: "Batel", slug: "batel" },
    { label: "Água Verde", slug: "agua-verde" },
    { label: "Centro", slug: "centro" },
    { label: "Cabral", slug: "cabral" },
    { label: "Boa Vista", slug: "boa-vista" },
    { label: "Bigorrilho", slug: "bigorrilho" },
    { label: "Juvevê", slug: "juveve" },
    { label: "Portão", slug: "portao" },
  ];

  const interfonesBairroSection = (
    <section className="py-12 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            Onde precisa de interfone?
          </h2>
          <p className="text-foreground/70">
            Mande no WhatsApp o <strong>bairro</strong> e o <strong>tipo de problema</strong> (sem áudio,
            portão não abre, vídeo sem imagem, instalar do zero…). Diagnóstico inicial em poucos minutos.
          </p>
        </div>

        <div className="mb-6">
          <p className="text-center text-xs uppercase tracking-wide font-semibold text-foreground/60 mb-3">
            Tipo de problema mais comum
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Instalação do zero",
              "Sem áudio / chiado",
              "Portão não abre",
              "Vídeo sem imagem",
              "Migrar para IP / app",
              "Manutenção condomínio",
              "Troca de monofone",
              "Reparo de fiação",
            ].map((p) => (
              <a
                key={p}
                href={`https://wa.me/5541997452053?text=${encodeURIComponent(
                  `Olá! Preciso de interfone em Curitiba/RM — problema: ${p}.`,
                )}`}
                target="_blank"
                rel="noopener"
                onClick={() =>
                  (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
                    event: "interfones_problem_chip",
                    label: p,
                    surface: "interfones_pillar",
                  })
                }
                className="text-xs rounded-full px-3 py-1.5 border border-border bg-card hover:border-secondary hover:bg-secondary/10 transition-colors font-medium"
              >
                {p}
              </a>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border/60 rounded-2xl p-6 md:p-8 mb-8 text-center shadow-card">
          <WhatsAppCTAButton
            defaultService="Interfones"
            defaultCity="Curitiba"
            surface="interfones_pillar"
            placement="mid"
            label="Falar sobre meu interfone no WhatsApp"
            variant="whatsapp"
            size="xl"
          />
          <div className="mt-3 text-xs text-foreground/60">
            Prefere mandar mensagem direta sem o quiz?{" "}
            <a
              href={`https://wa.me/5541997452053?text=${encodeURIComponent(
                "Olá! Preciso de atendimento para interfone em Curitiba/RM. Pode me ajudar?",
              )}`}
              target="_blank"
              rel="noopener"
              onClick={() =>
                (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
                  event: "interfones_wa_direct",
                  surface: "interfones_pillar",
                })
              }
              className="underline font-semibold text-secondary hover:text-secondary/80"
            >
              Abrir WhatsApp com mensagem pronta →
            </a>
          </div>
        </div>

        <h3 className="font-display text-lg md:text-xl font-bold mb-3 text-center">
          Atendimento por bairro em Curitiba
        </h3>
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {bairrosCuritiba.map((b) => (
            <Link
              key={b.slug}
              to={`/interfones/curitiba/${b.slug}`}
              className="inline-flex items-center gap-1.5 bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60 hover:bg-secondary/5 transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-secondary" />
              Interfones em {b.label}
            </Link>
          ))}
        </div>

        <h3 className="font-display text-lg md:text-xl font-bold mb-3 text-center">
          Atendimento por cidade
        </h3>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { label: "Curitiba", slug: "curitiba" },
            { label: "São José dos Pinhais", slug: "sao-jose-dos-pinhais" },
            { label: "Pinhais", slug: "pinhais" },
            { label: "Colombo", slug: "colombo" },
            { label: "Araucária", slug: "araucaria" },
            { label: "Campo Largo", slug: "campo-largo" },
          ].map((c) => (
            <Link
              key={c.slug}
              to={`/interfones/${c.slug}`}
              className="bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60"
            >
              Interfones em {c.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <>
      <Helmet>
        <title>Interfones em Curitiba: Instalação, Conserto e Manutenção | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Instalação e conserto de interfones em Curitiba e RM: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco, Thevear. Plantão 24h. WhatsApp (41) 99745-2053."
        />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/interfones" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Interfones em Curitiba: Instalação, Conserto e Manutenção" />
        <meta property="og:description" content="Conserto e instalação de interfones em Curitiba e RM: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco, Thevear. Plantão 24h." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/interfones" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.mestredosservicos.com.br/servicos" },
            { "@type": "ListItem", position: 3, name: "Interfones", item: "https://www.mestredosservicos.com.br/interfones" },
          ],
        })}</script>
      </Helmet>
      <ServicePageTemplate
        title="Interfones: Instalação, Conserto e Manutenção em Curitiba"
        subtitle="Residencial, condomínio, videoporteiro e IP — Intelbras, HDL, Amelco e mais"
        description="Conserto de interfone chiando, sem áudio, com portão travado ou central queimada. Instalação de videoporteiro e migração para sistema IP com app no celular. Atendimento em Curitiba e Região Metropolitana, com plantão 24h."
        icon={PhoneCall}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        schemaData={{
          serviceName: "Interfones",
          serviceDescription:
            "Instalação, conserto, manutenção e modernização de interfones residenciais, condominiais, videoporteiros e sistemas IP em Curitiba e Região Metropolitana.",
          serviceUrl: "https://www.mestredosservicos.com.br/interfones",
          serviceType: "HomeAndConstructionBusiness",
        }}
        extraSections={interfonesBairroSection}
      />
    </>
  );
};

export default Interfones;
