import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Tag, MessageCircle, Search, Wrench, Car, FlaskConical, ShieldCheck, Clock } from "lucide-react";

interface PriceRow {
  service: string;
  price: string;
  unit?: string;
  note: string;
}

const rows: PriceRow[] = [
  { service: "Orçamento via WhatsApp", price: "Gratuito", note: "Valor estimado, sujeito a diagnóstico" },
  { service: "Diagnóstico técnico (placas, TV, notebook, som, vídeo)", price: "R$ 90,00", note: "Cobrado apenas em desistência ou não aprovação do orçamento" },
  { service: "Reparo pré-aprovado (mínimo)", price: "R$ 300,00", note: "Acima desse valor, informado previamente para aprovação" },
  { service: "Visita técnica de inspeção – São José dos Pinhais", price: "R$ 69,99", unit: "até 15 min", note: "Sem compromisso, exclusivo para SJP" },
  { service: "Atendimento avulso de informática", price: "R$ 100,00", unit: "a cada 30 min", note: "Peças não inclusas" },
  { service: "Pacote 2 horas de informática", price: "R$ 299,00", unit: "até 2 h", note: "Acima disso, indicado o serviço de laboratório" },
  { service: "Logística + reparo em laboratório", price: "A partir de R$ 360,00", note: "Prazo de 7 a 15 dias úteis" },
  { service: "Serviços rápidos (até 30 min)", price: "A partir de R$ 99,99", note: "Hidráulica, elétrica, marido de aluguel e pequenos reparos" },
];

const Precos = () => {
  const url = "https://mestredosservicos.com.br/precos";

  // JSON-LD: ItemList de Offer/PriceSpecification para Rich Results
  const offerCatalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Tabela de preços – Mestre dos Serviços",
    itemListElement: rows.map((r, i) => ({
      "@type": "Offer",
      position: i + 1,
      name: r.service,
      description: r.note,
      priceCurrency: "BRL",
      price: (r.price.match(/[\d,]+/) || ["0"])[0].replace(",", "."),
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "BRL",
        price: (r.price.match(/[\d,]+/) || ["0"])[0].replace(",", "."),
        valueAddedTaxIncluded: true,
      },
      availability: "https://schema.org/InStock",
      areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://mestredosservicos.com.br" },
      { "@type": "ListItem", position: 2, name: "Preços", item: url },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Tabela de Preços | Diagnóstico, Reparo e Visita Técnica em Curitiba</title>
        <meta
          name="description"
          content="Tabela transparente de preços: orçamento gratuito via WhatsApp, diagnóstico R$ 90, reparo a partir de R$ 300, visita SJP R$ 69,99, avulso R$ 100/30min, laboratório a partir de R$ 360."
        />
        <link rel="canonical" href={url} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:title" content="Tabela de Preços – Mestre dos Serviços" />
        <meta property="og:description" content="Preços transparentes para diagnóstico, reparo, visita técnica e laboratório em Curitiba e Região." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(offerCatalog)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <section className="bg-hero py-16">
            <div className="container max-w-4xl text-center">
              <div className="w-16 h-16 mx-auto mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <Tag className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
                Tabela de Preços Transparente
              </h1>
              <p className="text-primary-foreground/85 text-lg mb-6">
                Sem surpresas: você sabe exatamente quanto custa cada serviço antes de aprovar.
              </p>
              <WhatsAppCTAButton
                defaultService="Orçamento"
                label="Pedir orçamento gratuito"
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/80"
              />
            </div>
          </section>

          <section className="py-12 md:py-16 bg-muted/40">
            <div className="container max-w-5xl">
              <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-primary/5">
                      <tr>
                        <th className="text-left p-4 font-semibold text-foreground">Serviço</th>
                        <th className="text-left p-4 font-semibold text-foreground">Valor</th>
                        <th className="text-left p-4 font-semibold text-foreground hidden md:table-cell">Observação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r, i) => (
                        <tr key={i} className={i % 2 ? "bg-muted/30" : ""}>
                          <td className="p-4 text-foreground font-medium border-t border-border/50">
                            {r.service}
                            <p className="text-xs text-muted-foreground md:hidden mt-1">{r.note}</p>
                          </td>
                          <td className="p-4 border-t border-border/50">
                            <span className="font-display text-base font-bold text-primary">{r.price}</span>
                            {r.unit && <span className="text-xs text-muted-foreground block">{r.unit}</span>}
                          </td>
                          <td className="p-4 text-muted-foreground border-t border-border/50 hidden md:table-cell">{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-8">
                {[
                  { icon: MessageCircle, t: "Orçamento sem custo", d: "Mande foto e descrição pelo WhatsApp e receba estimativa preliminar gratuita." },
                  { icon: Search, t: "Diagnóstico justo", d: "R$ 90 cobrados só se você desistir do reparo. Aprovou? Está incluso." },
                  { icon: Wrench, t: "Reparo pré-aprovado", d: "Mínimo de R$ 300. Acima disso, comunicamos antes de executar." },
                  { icon: Car, t: "Estacionamento", d: "É de responsabilidade do cliente fornecer vaga ou pagar estacionamento." },
                  { icon: FlaskConical, t: "Laboratório", d: "Reparos longos vão para bancada com prazo de 7 a 15 dias úteis." },
                  { icon: ShieldCheck, t: "Garantia escrita", d: "90 dias em peça e mão de obra, conforme CDC." },
                ].map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div key={i} className="flex gap-3 p-4 rounded-2xl bg-card border border-border/50">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-sm mb-1">{b.t}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{b.d}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-center mt-8 text-sm text-muted-foreground">
                <p className="flex items-center justify-center gap-2">
                  <Clock className="h-4 w-4" /> Valores válidos para Curitiba e Região Metropolitana.
                </p>
                <p className="mt-2">
                  Veja os <Link to="/termos-orcamento-pre-aprovado" className="text-primary underline">Termos completos</Link> ou
                  fale conosco no <a href="https://wa.me/5541997452053" target="_blank" rel="noopener noreferrer" className="text-primary underline">WhatsApp</a>.
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Precos;