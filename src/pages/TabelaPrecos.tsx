import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import {
  montagemMoveisEnrichment,
  assistenciaTecnicaEnrichment,
  eletricistaEnrichment,
  type PriceRow,
} from "@/data/servicoEnrichment";

interface TableGroup {
  title: string;
  slug: string;
  intro: string;
  rows: PriceRow[];
  ctaService: string;
  detalhes?: string;
}

const groups: TableGroup[] = [
  {
    title: "Montagem de móveis",
    slug: "montagem-moveis",
    intro:
      "Preços por peça (mão de obra). Móveis planejados são cobrados por m². Envie foto do manual ou da caixa pelo WhatsApp para orçamento fechado.",
    rows: montagemMoveisEnrichment("Curitiba").priceTable,
    ctaService: "Montagem de móveis",
  },
  {
    title: "Assistência técnica (TV Smart, eletrodomésticos, ar-condicionado)",
    slug: "assistencia-tecnica",
    intro:
      "Reparo em domicílio para TVs acima de 42\" e eletrodomésticos maiores. Coleta em bancada para eletrônicos portáteis. Peças cobradas à parte.",
    rows: assistenciaTecnicaEnrichment("Curitiba").priceTable,
    ctaService: "Assistência técnica",
  },
  {
    title: "Eletricista (residencial e comercial)",
    slug: "eletrica",
    intro:
      "Eletricistas com NR-10. Preços por serviço/ponto — material (cabo, disjuntor, tomada) cobrado à parte com nota fiscal.",
    rows: eletricistaEnrichment("Curitiba").priceTable,
    ctaService: "Eletricista",
  },
];

const TabelaPrecos = () => {
  const url = "https://www.mestredosservicos.com.br/tabela-de-precos";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Os preços da tabela já são finais?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Os valores da tabela são de referência (mão de obra a partir de). O orçamento final é confirmado por escrito no WhatsApp após envio de fotos/vídeos do local ou equipamento — obrigatório para todo atendimento.",
        },
      },
      {
        "@type": "Question",
        name: "Tem taxa de deslocamento em Curitiba e Região Metropolitana?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Não cobramos deslocamento em Curitiba e nos bairros centrais de São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Bairros distantes podem ter taxa reduzida informada antes do agendamento.",
        },
      },
      {
        "@type": "Question",
        name: "Como funciona o cancelamento?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Cancelamento em até 24 horas após a coleta/agendamento mantém o valor de R$ 99,99 (diagnóstico). Após 24h, o valor mínimo passa para R$ 299,99 conforme os Termos de Orçamento.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tabela de Preços | Serviços por item — Mestre dos Serviços</title>
        <meta
          name="description"
          content="Tabela de preços de referência por item: montagem de móveis, assistência técnica de TV Smart, eletricista, ar-condicionado e mais. A partir de R$ 99,99. Curitiba e RMC."
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Tabela de Preços | Mestre dos Serviços" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="bg-hero py-14 md:py-20">
          <div className="container max-w-4xl text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Tabela de preços por item
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-6">
              Valores de referência da mão de obra em Curitiba e Região Metropolitana.
              O orçamento final é sempre confirmado por escrito no WhatsApp após envio
              obrigatório de fotos/vídeos.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService="Consulta de preços"
                defaultCity="Curitiba"
                placement="hero"
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/70"
              />
            </div>
          </div>
        </section>

        {/* Índice */}
        <section className="py-8 bg-muted/40 border-b border-border/50">
          <div className="container max-w-4xl">
            <p className="text-sm text-muted-foreground mb-3 font-semibold">Ir direto para:</p>
            <div className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <a
                  key={g.slug}
                  href={`#${g.slug}`}
                  className="inline-flex items-center rounded-full border border-border/60 bg-card px-4 py-1.5 text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition"
                >
                  {g.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Tabelas */}
        {groups.map((g) => (
          <section
            key={g.slug}
            id={g.slug}
            className="py-14 bg-background border-b border-border/40 scroll-mt-24"
          >
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">{g.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">{g.intro}</p>
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
                <table className="w-full text-left">
                  <thead className="bg-muted/50 text-xs md:text-sm uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Item / serviço</th>
                      <th className="px-4 py-3">A partir de</th>
                      <th className="px-4 py-3 hidden md:table-cell">Observação</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {g.rows.map((row, i) => (
                      <tr key={i} className="border-t border-border/50">
                        <td className="px-4 py-3 font-medium text-foreground">{row.item}</td>
                        <td className="px-4 py-3 text-primary font-semibold">{row.price}</td>
                        <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                          {row.note ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <WhatsAppCTAButton
                  defaultService={g.ctaService}
                  defaultCity="Curitiba"
                  placement="mid"
                  variant="default"
                  size="lg"
                />
                <Link
                  to={`/${g.slug}`}
                  className="text-sm text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  Ver página completa de {g.title.toLowerCase()}
                </Link>
              </div>
            </div>
          </section>
        ))}

        {/* Rodapé de política */}
        <section className="py-10 bg-muted/30">
          <div className="container max-w-4xl text-sm text-muted-foreground leading-relaxed space-y-2">
            <p>
              <strong className="text-foreground">Política de valores:</strong>{" "}
              Diagnóstico/visita técnica: R$ 99,99 (até 30 min). Valor mínimo por
              atendimento: R$ 99,99. Cancelamento em até 24h após a coleta: R$ 99,99.
              Após 24h: R$ 299,99.
            </p>
            <p>
              Preços informados são de mão de obra. Peças e materiais são orçados à
              parte com nota fiscal. Consulte os{" "}
              <Link to="/termos-orcamento" className="underline text-primary">
                Termos de Orçamento
              </Link>{" "}
              e nossa{" "}
              <Link to="/garantias" className="underline text-primary">
                política de garantias
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default TabelaPrecos;