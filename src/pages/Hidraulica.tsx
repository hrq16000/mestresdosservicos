import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Droplets } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import CasesRelacionadosBlock from "@/components/CasesRelacionadosBlock";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { pillarContent } from "@/data/pillarServices";

const Hidraulica = () => {
  const rich = pillarContent["hidraulica"];
  const services = [
    "Conserto de vazamentos",
    "Instalação de louças sanitárias",
    "Instalação de metais",
    "Troca de chuveiros",
    "Instalação e reparo de pias",
    "Troca de torneiras",
    "Reparos emergenciais",
    "Adequações hidráulicas",
    "Desentupimento",
    "Instalação de aquecedores",
    "Troca de sifões",
    "Reparo de caixas d'água",
  ];

  const relatedLinks = [
    { label: "FAQ - Encanador", href: "/faq-hidraulica" },
    { label: "Sobre Encanador", href: "/sobre-hidraulica" },
    { label: "Encanador Curitiba", href: "/encanador-curitiba" },
    { label: "Encanador São José dos Pinhais", href: "/encanador-sao-jose-dos-pinhais" },
    { label: "Encanador Pinhais", href: "/encanador-pinhais" },
    { label: "Encanador Colombo", href: "/encanador-colombo" },
  ];

  const bairrosCuritiba = [
    { label: "Batel", slug: "batel" },
    { label: "Água Verde", slug: "agua-verde" },
    { label: "Centro", slug: "centro" },
    { label: "Cabral", slug: "cabral" },
    { label: "Boa Vista", slug: "boa-vista" },
    { label: "Bigorrilho", slug: "bigorrilho" },
    { label: "Champagnat", slug: "champagnat" },
    { label: "Jardim Botânico", slug: "jardim-botanico" },
  ];

  const cidades = [
    { label: "Curitiba", slug: "curitiba" },
    { label: "São José dos Pinhais", slug: "sao-jose-dos-pinhais" },
    { label: "Pinhais", slug: "pinhais" },
    { label: "Colombo", slug: "colombo" },
    { label: "Araucária", slug: "araucaria" },
    { label: "Campo Largo", slug: "campo-largo" },
  ];

  const hidraulicaBairroSection = (
    <section className="py-12 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            Encanador perto de você
          </h2>
          <p className="text-foreground/70">
            Mande no WhatsApp o <strong>bairro</strong> e o <strong>tipo de problema</strong>{" "}
            (vazamento, entupimento, aquecedor que não acende, troca de torneira…). Diagnóstico
            inicial em poucos minutos. A partir de <strong>R$ 99,99</strong>.
          </p>
        </div>

        <div className="mb-6">
          <p className="text-center text-xs uppercase tracking-wide font-semibold text-foreground/60 mb-3">
            Problema mais comum
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Vazamento em torneira/registro",
              "Vazamento dentro da parede",
              "Pia/ralo entupido",
              "Vaso sanitário entupido",
              "Trocar chuveiro/aquecedor",
              "Aquecedor a gás não acende",
              "Caixa d'água com problema",
              "Plantão emergencial 24h",
            ].map((p) => (
              <a
                key={p}
                href={`https://wa.me/5541997452053?text=${encodeURIComponent(
                  `Olá! Preciso de encanador em Curitiba/RM — problema: ${p}.`,
                )}`}
                target="_blank"
                rel="noopener"
                onClick={() =>
                  (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
                    event: "hidraulica_problem_chip",
                    label: p,
                    surface: "hidraulica_pillar",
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
            defaultService="Hidráulica"
            defaultCity="Curitiba"
            surface="hidraulica_pillar"
            placement="mid"
            label="Falar com encanador no WhatsApp"
            variant="whatsapp"
            size="xl"
          />
        </div>

        <h3 className="font-display text-lg md:text-xl font-bold mb-3 text-center">
          Bairros mais atendidos em Curitiba
        </h3>
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {bairrosCuritiba.map((b) => (
            <Link
              key={b.slug}
              to={`/hidraulica/curitiba/${b.slug}`}
              className="bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60 hover:bg-secondary/5 transition-colors"
            >
              Encanador em {b.label}
            </Link>
          ))}
        </div>

        <h3 className="font-display text-lg md:text-xl font-bold mb-3 text-center">
          Atendimento por cidade
        </h3>
        <div className="flex flex-wrap justify-center gap-2">
          {cidades.map((c) => (
            <Link
              key={c.slug}
              to={`/hidraulica/${c.slug}`}
              className="bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60"
            >
              Encanador em {c.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <>
      <Helmet>
        <title>Encanador 24h e Hidráulica em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Encanador e hidráulica em Curitiba, São José dos Pinhais, Pinhais, Colombo e em todo o Brasil via rede de parceiros. Conserto de vazamentos, desentupimento, instalação de louças Deca, Docol, Roca, chuveiros Lorenzetti e aquecedores Bosch/Rinnai. Bairros nobres atendidos. Desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="encanador curitiba, hidráulica curitiba, conserto vazamento, desentupimento, instalação aquecedor bosch, aquecedor rinnai, louça deca, metais docol, chuveiro lorenzetti, encanador são josé dos pinhais, encanador emergência, encanador brasil" />
        <meta property="og:title" content="Encanador 24h em Curitiba e Brasil | Mestre dos Serviços" />
        <meta property="og:description" content="Hidráulica, vazamentos, desentupimento e aquecedores Bosch/Rinnai. Curitiba + parceiros nacionais. A partir de R$ 99,99." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/hidraulica" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.mestredosservicos.com.br/servicos" },
            { "@type": "ListItem", position: 3, name: "Hidráulica", item: "https://www.mestredosservicos.com.br/hidraulica" },
          ],
        })}</script>
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Encanador 24h em Curitiba e Brasil" />
        <meta name="twitter:description" content="Vazamentos, desentupimento, aquecedores. A partir de R$ 99,99." />
      </Helmet>
      <ServicePageTemplate
        title="Hidráulica & Reparos"
        subtitle="Soluções completas em hidráulica"
        description="Conserto de vazamentos, instalação de louças e metais, chuveiros, pias, torneiras e reparos emergenciais."
        icon={Droplets}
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
          serviceName: "Encanador / Hidráulica",
          serviceDescription: "Serviços de hidráulica em Curitiba e região. Vazamentos, instalação de louças, chuveiros, torneiras.",
          serviceUrl: "https://www.mestredosservicos.com.br/hidraulica",
          serviceType: "Plumber"
        }}
        extraSections={
          <>
            <LocalBusinessSchema
              name="Mestre dos Serviços — Hidráulica"
              description="Encanador 24h em Curitiba e RM. Vazamentos, desentupimento, aquecedores e troca de louças."
              city="Curitiba"
              url="https://www.mestredosservicos.com.br/hidraulica"
              service="Hidráulica e Encanador"
            />
            {hidraulicaBairroSection}
            <CasesRelacionadosBlock service="/hidraulica" />
          </>
        }
      />
    </>
  );
};

export default Hidraulica;
