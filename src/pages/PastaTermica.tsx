import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { CheckCircle2, XCircle, Clock, Shield, Thermometer, Award, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/pasta-termica`;
const COVER = `${SITE}/blog/pasta-termica-aplicacao.jpg`;

const COMPARISON = [
  { tipo: "Genérica seringa branca", k: "0,8 W/mK", dura: "2 a 4 meses", preco: "R$ 5 a 12", bad: true },
  { tipo: "Implastec / Carbono", k: "1,5 W/mK", dura: "6 a 12 meses", preco: "R$ 15 a 25", bad: true },
  { tipo: "Arctic MX-4 / MX-6", k: "8,5 W/mK", dura: "6 a 8 anos", preco: "R$ 50 a 90" },
  { tipo: "Thermal Grizzly Kryonaut", k: "12,5 W/mK", dura: "4 a 6 anos", preco: "R$ 120 a 180" },
  { tipo: "IC Diamond 24K (ouro/diamante)", k: "11 W/mK", dura: "10+ anos", preco: "R$ 180 a 250", premium: true },
  { tipo: "Metal líquido (gálio)", k: "70+ W/mK", dura: "5 a 8 anos", preco: "R$ 200 a 350", premium: true },
];

const FAQ = [
  {
    q: "Pasta térmica de ouro existe mesmo ou é só marketing?",
    a: "Existe e tem base científica. Marcas como IC Diamond e Coollaboratory adicionam micropartículas de ouro porque o ouro não oxida — mantendo a condutividade térmica estável por mais de 10 anos.",
  },
  {
    q: "Vale pagar R$ 200 numa pasta se a barata custa R$ 10?",
    a: "Sim. Pasta barata exige troca 3 a 4 vezes por ano (R$ 100 + mão de obra cada vez) e seu PC fica 10 a 16°C mais quente. Em 5 anos, a premium sai mais barata e protege os componentes.",
  },
  {
    q: "Quanto tempo dura a aplicação no meu PC ou notebook?",
    a: "PC desktop: 60 a 90 minutos. Notebook gamer (com troca de thermal pads): 2 a 3 horas. Console PS5/Xbox: 1h30. Tudo com teste de temperatura antes/depois.",
  },
  {
    q: "Atendem em domicílio em Curitiba e SJP?",
    a: "Sim, em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Visita técnica a partir de R$ 99,99 (até 20 minutos) ou retira/entrega.",
  },
  {
    q: "Vocês dão garantia?",
    a: "Sim. 90 dias de garantia escrita conforme o Código de Defesa do Consumidor, com relatório fotográfico antes/depois e teste de temperatura.",
  },
];

const PastaTermica = () => {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Pasta térmica de ouro e prata vs barata: qual dura mais e qual entregamos em Curitiba",
    description:
      "Comparativo técnico de pasta térmica premium (prata coloidal, ouro, diamante) vs pasta genérica. Tabela de condutividade, durabilidade real e preços. Aplicação profissional em Curitiba.",
    image: [COVER],
    datePublished: "2026-05-10",
    dateModified: "2026-05-10",
    author: { "@type": "Organization", name: "Mestre dos Serviços", url: SITE },
    publisher: {
      "@type": "Organization",
      name: "Mestre dos Serviços",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.jpg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Troca de pasta térmica premium em Curitiba",
    serviceType: "Computer maintenance",
    provider: {
      "@type": "LocalBusiness",
      name: "Mestre dos Serviços",
      telephone: "+5541997452053",
      address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
    },
    areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
    offers: { "@type": "Offer", price: "99.99", priceCurrency: "BRL" },
  };

  const title =
    "Pasta térmica de ouro e prata vs barata em Curitiba: qual dura 10 anos e qual nem 3 meses";
  const description =
    "Pasta térmica premium à base de prata e partículas de ouro pode passar de 10 anos. A genérica vira pasta de dente em 90 dias. Tabela técnica + aplicação profissional em Curitiba.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={COVER} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={COVER} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-12 md:py-20">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
                <div>
                  <span className="inline-block bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
                    Informática · Curitiba
                  </span>
                  <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4 leading-tight">
                    Pasta térmica de <span className="text-secondary">ouro e prata</span> vs pasta barata
                  </h1>
                  <p className="text-primary-foreground/80 text-lg mb-6">
                    Uma gota de pasta premium com prata coloidal e partículas micronizadas de ouro pode passar de
                    <strong className="text-secondary"> 10 anos</strong>. A genérica vira pasta de dente em 90 dias e seu PC
                    perde até <strong className="text-secondary">40% de desempenho</strong> por throttling.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <WhatsAppCTAButton
                      defaultService="Troca de pasta térmica premium"
                      defaultCity="Curitiba"
                      label="Orçamento de pasta térmica"
                      variant="hero"
                      size="lg"
                      noticeClassName="text-primary-foreground/70"
                    />
                    <Link
                      to="/agendar-diagnostico"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors text-sm font-semibold"
                    >
                      Agendar diagnóstico (R$ 99,99)
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <figure className="rounded-2xl overflow-hidden shadow-2xl border border-primary-foreground/10">
                  <img
                    src="/blog/pasta-termica-aplicacao.jpg"
                    alt="Aplicação correta de pasta térmica premium sobre processador"
                    width={1200}
                    height={800}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </section>

          {/* Mini KPIs */}
          <section className="py-10 bg-background border-b border-border">
            <div className="container grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {[
                { icon: Thermometer, big: "16°C", txt: "queda só trocando a pasta" },
                { icon: Clock, big: "10+ anos", txt: "de durabilidade (premium)" },
                { icon: Award, big: "12,5 W/mK", txt: "condutividade Kryonaut" },
                { icon: Shield, big: "90 dias", txt: "garantia escrita CDC" },
              ].map((i, idx) => (
                <Card key={idx} className="p-4 text-center">
                  <i.icon className="h-6 w-6 mx-auto text-secondary mb-2" />
                  <div className="font-display text-2xl font-bold text-primary">{i.big}</div>
                  <div className="text-xs text-muted-foreground mt-1">{i.txt}</div>
                </Card>
              ))}
            </div>
          </section>

          {/* Comparativo lado a lado */}
          <section className="py-14 bg-background">
            <div className="container max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8">
                Pasta premium vs pasta barata — lado a lado
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-2 border-destructive/40">
                  <div className="flex items-center gap-2 mb-4">
                    <XCircle className="h-6 w-6 text-destructive" />
                    <h3 className="font-display text-xl font-bold">Pasta barata (genérica)</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• Silicone leve evapora em 90 dias</li>
                    <li>• Vira pó branco rachado (efeito "pasta de dente")</li>
                    <li>• Condutividade ≈ 0,8 W/mK</li>
                    <li>• PC sobe 10 a 16°C, perde 30 a 40% FPS</li>
                    <li>• Troca 3 a 4 vezes por ano</li>
                  </ul>
                </Card>
                <Card className="p-6 border-2 border-secondary bg-secondary/5">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="h-6 w-6 text-secondary" />
                    <h3 className="font-display text-xl font-bold">Pasta premium (prata + ouro)</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• Prata coloidal + nanopartículas de ouro/diamante</li>
                    <li>• Ouro não oxida — canal térmico estável</li>
                    <li>• Condutividade 8 a 14 W/mK</li>
                    <li>• Mantém temperatura por <strong>10+ anos</strong></li>
                    <li>• Aplicação única por mais de uma década</li>
                  </ul>
                </Card>
              </div>
            </div>
          </section>

          {/* Tabela */}
          <section className="py-14 bg-muted/40">
            <div className="container max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8">
                Tabela técnica completa (W/mK, durabilidade e preço)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-card">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      <th className="text-left px-4 py-3">Tipo</th>
                      <th className="text-left px-4 py-3">Condutividade</th>
                      <th className="text-left px-4 py-3">Durabilidade</th>
                      <th className="text-left px-4 py-3">Preço</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON.map((row, i) => (
                      <tr
                        key={i}
                        className={
                          row.premium
                            ? "bg-secondary/10 border-t border-border"
                            : row.bad
                              ? "bg-destructive/5 border-t border-border"
                              : "border-t border-border"
                        }
                      >
                        <td className="px-4 py-3 font-medium">{row.tipo}</td>
                        <td className="px-4 py-3">{row.k}</td>
                        <td className="px-4 py-3">{row.dura}</td>
                        <td className="px-4 py-3">{row.preco}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Fonte: testes próprios em bancada (Ryzen 7 5800X + cooler tower) e datasheets dos fabricantes.
              </p>
            </div>
          </section>

          {/* Como aplicamos */}
          <section className="py-14 bg-background">
            <div className="container max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8">
                Como aplicamos profissionalmente em Curitiba
              </h2>
              <ol className="space-y-4 text-base">
                {[
                  "Bancada antiestática com pulseira ESD aterrada.",
                  "Limpeza completa da pasta antiga com álcool isopropílico 99,8%.",
                  "Inspeção visual do IHS, socket e thermal pads.",
                  "Aplicação de uma 'ervilha' de pasta premium (Arctic MX-6, Kryonaut ou IC Diamond).",
                  "Recolocação do cooler com torque correto e diagonal cruzada.",
                  "Teste em Cinebench R23 e HWInfo64 — relatório com temperatura antes/depois.",
                  "Garantia escrita de 90 dias e nota fiscal.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* CTA midpage */}
          <section className="py-12 bg-primary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
                Quer trocar a pasta térmica do seu PC, notebook ou console?
              </h2>
              <p className="text-primary-foreground/80 mb-5 max-w-2xl mx-auto">
                A partir de <strong>R$ 99,99</strong> em desktop. Notebook gamer com pads premium a partir de R$ 220.
                Atendemos Curitiba, SJP, Pinhais, Colombo, Araucária e Campo Largo.
              </p>
              <div className="flex justify-center">
                <WhatsAppCTAButton
                  defaultService="Troca de pasta térmica premium"
                  defaultCity="Curitiba"
                  label="Solicitar orçamento no WhatsApp"
                  variant="hero"
                  size="xl"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-14 bg-background">
            <div className="container max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-6">
                Perguntas frequentes
              </h2>
              <Accordion type="single" collapsible>
                {FAQ.map((f, i) => (
                  <AccordionItem key={i} value={`f-${i}`}>
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <div className="mt-10 p-6 rounded-xl border border-border bg-muted/40 text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Continue lendo no nosso portal de Informática:
                </p>
                <div className="flex flex-wrap justify-center gap-2 text-sm">
                  <Link to="/blog/pasta-termica-ouro-prata-vs-barata-durabilidade" className="px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary">
                    Matéria completa sobre pasta térmica
                  </Link>
                  <Link to="/blog/manutencao-pc-gamer-curitiba" className="px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary">
                    Manutenção de PC gamer
                  </Link>
                  <Link to="/blog/limpeza-interna-pc-curitiba" className="px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary">
                    Limpeza interna de PC
                  </Link>
                  <Link to="/informatica" className="px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary">
                    Assistência de Informática
                  </Link>
                </div>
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

export default PastaTermica;