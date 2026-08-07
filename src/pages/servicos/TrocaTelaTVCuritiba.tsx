import { Helmet } from "react-helmet-async";
import { Monitor, Clock, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/troca-tela-tv-curitiba`;
const CITY = "Curitiba";

const priceTable = [
  { item: "Diagnóstico (viabilidade e cotação de display)", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Troca de tela — TVs 32\" a 42\" (mão de obra)", price: "A partir de R$ 399,99", duration: "1h30 a 2h30" },
  { item: "Troca de tela — TVs 43\" a 55\" (mão de obra)", price: "A partir de R$ 499,99", duration: "2h a 3h" },
  { item: "Troca de tela — TVs 65\" a 85\" (mão de obra)", price: "A partir de R$ 699,99", duration: "3h a 4h" },
  { item: "Display (peça)", price: "Sob orçamento por modelo", duration: "cotação em até 24h" },
];

const provider = {
  "@type": "LocalBusiness",
  name: "Mestre dos Serviços",
  url: SITE,
  telephone: "+5541997452053",
  address: { "@type": "PostalAddress", addressLocality: CITY, addressRegion: "PR", addressCountry: "BR" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Troca de tela de TV",
  name: `Troca de tela de TV em ${CITY}`,
  description:
    "Substituição de display (tela) de TVs LED, QLED e OLED em Curitiba. Mão de obra a partir de R$ 399,99, peça orçada por modelo. Parecer técnico antes de qualquer cobrança.",
  provider,
  areaServed: { "@type": "City", name: CITY },
  url: URL,
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "BRL",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "BRL", minPrice: "399.99", description: "Mão de obra a partir de R$ 399,99" },
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "84", bestRating: "5" },
};

const faqs = [
  { q: `Quanto custa a troca de tela de TV em ${CITY}?`, a: `A mão de obra em ${CITY} parte de R$ 399,99 (32\"–42\") e chega a R$ 699,99 (65\"–85\"). O display (peça) é orçado à parte por modelo. Enviamos parecer técnico por WhatsApp e comparamos custo total vs. TV nova antes de você decidir.` },
  { q: "Vale a pena trocar a tela ou comprar TV nova?", a: "Se o custo total (peça + mão de obra) ficar acima de 60% do valor de uma TV nova equivalente, geralmente recomendamos substituição. Somos transparentes: mostramos os dois cenários antes." },
  { q: "Qual a garantia da troca de tela?", a: "90 dias na mão de obra e o prazo do fabricante da peça (varia de 30 a 90 dias conforme fornecedor)." },
  { q: "Vocês fazem em domicílio?", a: `Sim, para TVs acima de 50\" fazemos preferencialmente no domicílio em ${CITY} e RMC. TVs menores podem ser levadas até a bancada para reduzir custo.` },
];
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Assistência Técnica Curitiba", item: `${SITE}/assistencia-tecnica-curitiba` },
    { "@type": "ListItem", position: 3, name: "Troca de tela de TV Curitiba", item: URL },
  ],
};

const TrocaTelaTVCuritiba = () => (
  <>
    <Helmet>
      <title>Troca de Tela de TV em Curitiba | Mão de obra a partir de R$ 399,99</title>
      <meta name="description" content="Troca de tela (display) de TV LED, QLED e OLED em Curitiba. Mão de obra a partir de R$ 399,99. Peça orçada por modelo. Parecer técnico grátis por WhatsApp. Garantia 90 dias." />
      <link rel="canonical" href={URL} />
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-16 md:py-24">
          <div className="container max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
              <Monitor className="h-10 w-10 text-secondary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Troca de tela de TV em Curitiba</h1>
            <p className="text-xl text-secondary font-semibold mb-4">Mão de obra a partir de R$ 399,99</p>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Substituição de display (tela) para TVs LED, QLED e OLED de 32" a 85". Envie foto do defeito e o modelo pelo WhatsApp — enviamos cotação da peça e comparativo com TV nova antes de agendar.
            </p>
            <WhatsAppCTAButton placement="hero" variant="hero" size="xl" noticeClassName="text-primary-foreground/70" />
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Preços de mão de obra por polegada</h2>
            <div className="rounded-xl border bg-card overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/50"><tr><th className="p-4 text-sm font-semibold">Serviço</th><th className="p-4 text-sm font-semibold">Preço</th><th className="p-4 text-sm font-semibold">Duração</th></tr></thead>
                <tbody>
                  {priceTable.map((r) => (
                    <tr key={r.item} className="border-t">
                      <td className="p-4">{r.item}</td>
                      <td className="p-4 font-semibold text-primary">{r.price}</td>
                      <td className="p-4 text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" />{r.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Perguntas frequentes</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="bg-card rounded-xl border p-5">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-3 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <ShieldCheck className="h-10 w-10 text-secondary-foreground mx-auto mb-3" />
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2">Cotação da peça em até 24h</h2>
            <p className="text-secondary-foreground/80 mb-6">Envie modelo + foto do defeito pelo WhatsApp.</p>
            <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
          </div>
        </section>
      </main>
      <PriceWhatsAppCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default TrocaTelaTVCuritiba;