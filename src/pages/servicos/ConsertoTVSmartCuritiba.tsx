import { Helmet } from "react-helmet-async";
import { Tv, Check, Clock, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import { tvSmartFaqs } from "@/data/tvSmartFaqs";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/conserto-tv-smart-curitiba`;
const CITY = "Curitiba";

const priceTable = [
  { item: "Diagnóstico em domicílio (TV Smart)", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Conserto de TV Smart (mão de obra)", price: "A partir de R$ 299,99", duration: "1h a 3h" },
  { item: "TV Smart sem imagem (backlight/fonte/T-CON)", price: "A partir de R$ 249,99", duration: "1h a 2h" },
  { item: "Reset de firmware / apps travando", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Placa principal / substituição de componentes", price: "Sob orçamento", duration: "2h a 5h" },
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
  serviceType: "Conserto de TV Smart",
  name: `Conserto de TV Smart em ${CITY}`,
  description:
    "Assistência técnica de TV Smart LED, QLED, OLED e Mini-LED em domicílio em Curitiba. Samsung, LG, Sony, TCL, Philco, AOC e Panasonic. Garantia 90 dias.",
  provider,
  areaServed: { "@type": "City", name: CITY },
  url: URL,
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "BRL",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "BRL", minPrice: "99.99", description: "A partir de R$ 99,99 (diagnóstico em domicílio)" },
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "128", bestRating: "5" },
};

const faqs = tvSmartFaqs(CITY);
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Assistência Técnica Curitiba", item: `${SITE}/assistencia-tecnica-curitiba` },
    { "@type": "ListItem", position: 3, name: "Conserto de TV Smart Curitiba", item: URL },
  ],
};

const ConsertoTVSmartCuritiba = () => (
  <>
    <Helmet>
      <title>Conserto de TV Smart em Curitiba | Domicílio | A partir de R$ 99,99</title>
      <meta name="description" content="Conserto de TV Smart em Curitiba em domicílio. Samsung, LG, Sony, TCL. Diagnóstico R$ 99,99 (até 30 min). Mão de obra a partir de R$ 299,99. Garantia 90 dias. WhatsApp (41) 99745-2053." />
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
              <Tv className="h-10 w-10 text-secondary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Conserto de TV Smart em Curitiba
            </h1>
            <p className="text-xl text-secondary font-semibold mb-4">Diagnóstico em domicílio a partir de R$ 99,99</p>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Assistência técnica multimarca em Curitiba para TV Smart LED, QLED, OLED e Mini-LED até 85". Envie foto/vídeo do defeito pelo WhatsApp e receba parecer técnico antes da visita.
            </p>
            <WhatsAppCTAButton placement="hero" variant="hero" size="xl" noticeClassName="text-primary-foreground/70" />
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Preços e duração estimada</h2>
            <div className="rounded-xl border bg-card overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-4 text-sm font-semibold">Serviço</th>
                    <th className="p-4 text-sm font-semibold">Preço</th>
                    <th className="p-4 text-sm font-semibold">Duração</th>
                  </tr>
                </thead>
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
            <p className="text-xs text-muted-foreground mt-3">
              Peças (display, fonte, T-CON, placa principal) orçadas à parte conforme modelo. Sem conserto viável, você paga apenas os R$ 99,99 do diagnóstico.
            </p>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Marcas atendidas</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["Samsung","LG","Sony","TCL","Philco","AOC","Panasonic","Philips","Semp Toshiba","Britânia","Multilaser","HQ"].map((b) => (
                <div key={b} className="bg-card rounded-xl p-4 text-center border shadow-card">
                  <span className="font-semibold text-foreground">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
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
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2">Garantia de 90 dias na mão de obra</h2>
            <p className="text-secondary-foreground/80 mb-6">Envie foto do defeito pelo WhatsApp e agende no mesmo dia.</p>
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

export default ConsertoTVSmartCuritiba;