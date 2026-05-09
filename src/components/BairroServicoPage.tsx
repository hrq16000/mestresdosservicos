import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Phone, Check, Star, Clock, Shield } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import { Button } from "./ui/button";
import type { BairroServicoEntry } from "@/data/bairroServicos";

const SITE = "https://mestredosservicos.com.br";

const SERVICO_CONTEUDO: Record<string, { intro: string; itens: string[]; faq: { q: string; a: string }[] }> = {
  eletricista: {
    intro: "Atendimento elétrico residencial e comercial com profissional NR-10. Diagnóstico, instalação de tomadas, troca de disjuntor, fiação e quadro de luz.",
    itens: ["Troca de disjuntor e DR", "Instalação de tomadas e interruptores", "Diagnóstico de curto-circuito", "Quadro de distribuição", "Aterramento e SPDA"],
    faq: [
      { q: "Quanto custa um eletricista?", a: "A partir de R$ 99,99 para serviços de até 30 minutos. Visita técnica e orçamento gratuitos." },
      { q: "Atendem urgência elétrica?", a: "Sim, atendimento rápido em até 90 minutos no bairro pelo WhatsApp (41) 99745-2053." },
    ],
  },
  encanador: {
    intro: "Encanador para vazamentos, desentupimento, troca de registro e instalação hidráulica residencial e predial com garantia escrita.",
    itens: ["Localização de vazamento sem quebra", "Desentupimento de pia, vaso e ralo", "Troca de registro e válvula", "Instalação de chuveiro/torneira", "Conserto de descarga"],
    faq: [
      { q: "Detectam vazamento sem quebrar parede?", a: "Sim, usamos geofone eletrônico e câmera para localizar o vazamento sem destruição." },
      { q: "Atendem desentupimento urgente?", a: "Sim, equipamento de hidrojato disponível para casos urgentes no bairro." },
    ],
  },
  pintor: {
    intro: "Pintura interna e externa, textura, grafiato e acabamentos premium. Massa nivelada, tinta lavável e proteção de móveis incluídos.",
    itens: ["Pintura de paredes e teto", "Massa corrida e gesso", "Textura, grafiato e efeitos", "Pintura externa e fachada", "Esmalte em portas e portões"],
    faq: [
      { q: "A tinta está incluída no preço?", a: "Cobramos mão de obra e a tinta pode ser fornecida ou comprada conosco com desconto." },
      { q: "Quantos dias leva uma pintura?", a: "Apartamento de 2 quartos: 2 a 4 dias úteis dependendo do estado das paredes." },
    ],
  },
  marido: {
    intro: "Pequenos reparos, fixações, montagem de móveis simples e manutenções rápidas a partir de R$ 99,99 (até 30 minutos).",
    itens: ["Fixação de prateleiras e quadros", "Instalação de varal e suporte de TV", "Troca de fechadura e maçaneta", "Montagem de móveis simples", "Pequenos reparos hidráulicos e elétricos"],
    faq: [
      { q: "Quanto custa o marido de aluguel?", a: "R$ 99,99 nos primeiros 30 minutos. Depois R$ 60 por hora adicional." },
      { q: "Vocês trazem ferramentas?", a: "Sim, trazemos parafusadeira, furadeira, bucha, parafuso e nível." },
    ],
  },
  informatica: {
    intro: "Suporte técnico de informática residencial e empresarial: formatação, redes Wi-Fi, vírus e configuração de impressora e roteador.",
    itens: ["Formatação Windows e macOS", "Configuração de Wi-Fi e roteador", "Remoção de vírus e malware", "Backup e recuperação de dados", "Upgrade de SSD e memória"],
    faq: [
      { q: "Atendem em domicílio?", a: "Sim, atendimento técnico no local do cliente em todo o bairro." },
      { q: "Dão garantia no serviço?", a: "Sim, 90 dias de garantia em formatação e instalação." },
    ],
  },
  cftv: {
    intro: "Instalação e manutenção de câmeras CFTV, DVR, IP e monitoramento remoto via celular para residências, comércios e condomínios.",
    itens: ["Câmeras IP e analógicas Full HD", "DVR/NVR com acesso remoto", "Cabeamento estruturado", "Manutenção de sistemas existentes", "Configuração de visão noturna"],
    faq: [
      { q: "Posso ver as câmeras pelo celular?", a: "Sim, configuramos acesso remoto com aplicativo gratuito." },
      { q: "Qual a garantia das câmeras?", a: "1 ano para equipamentos e 90 dias para mão de obra." },
    ],
  },
};

const localBusinessSchema = (data: BairroServicoEntry) => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${SITE}${data.path}#business`,
  name: `Mestre dos Serviços - ${data.servicoLabel} ${data.bairro}`,
  url: `${SITE}${data.path}`,
  telephone: "+5541997452053",
  priceRange: "R$ 99,99 - R$ 5.000",
  image: `${SITE}/og-image.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: data.cidade,
    addressRegion: "PR",
    addressCountry: "BR",
    streetAddress: `Atendimento em domicílio - ${data.bairro}`,
  },
  geo: { "@type": "GeoCoordinates", latitude: data.cityLat, longitude: data.cityLng },
  areaServed: { "@type": "Place", name: `${data.bairro}, ${data.cidade}` },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "07:00", closes: "22:00",
  }],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "127" },
});

const BairroServicoPage = ({ data }: { data: BairroServicoEntry }) => {
  const c = SERVICO_CONTEUDO[data.servicoKey];
  const title = `${data.servicoLabel} no ${data.bairro} - ${data.cidade} | Mestre dos Serviços`;
  const description = `${data.servicoLabel} no bairro ${data.bairro}, ${data.cidade}: ${c.intro.slice(0, 100)} A partir de R$ 99,99.`;
  const url = `${SITE}${data.path}`;
  const wpp = encodeURIComponent(`Olá! Preciso de ${data.servicoLabel} no ${data.bairro}, ${data.cidade}.`);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: data.cidade, item: `${SITE}/${data.citySlug}` },
      { "@type": "ListItem", position: 3, name: `${data.servicoLabel} - ${data.bairro}`, item: url },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description.slice(0, 160)} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description.slice(0, 160)} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema(data))}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>
      <Header />
      <main>
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">{data.bairro}, {data.cidade}</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              {data.servicoLabel} no {data.bairro}
            </h1>
            <p className="text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto">{c.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={`https://wa.me/5541997452053?text=${wpp}`} target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="lg" className="cta-shine gap-2 w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5" />Orçamento no WhatsApp
                </Button>
              </a>
              <a href="tel:+5541997452053">
                <Button variant="outline" size="lg" className="cta-shine gap-2 w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="h-5 w-5" />(41) 99745-2053
                </Button>
              </a>
            </div>
          </div>
        </section>

        <nav className="bg-muted/30 py-3 border-b">
          <div className="container text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Início</Link> /{" "}
            <Link to={`/${data.citySlug}`} className="hover:text-primary">{data.cidade}</Link> /{" "}
            <span className="text-foreground">{data.servicoLabel} - {data.bairro}</span>
          </div>
        </nav>

        <section className="py-12 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">O que fazemos no {data.bairro}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {c.itens.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl border card-lift">
                  <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold">Atendimento rápido</h3>
                <p className="text-sm text-muted-foreground">Profissional no {data.bairro} em até 90 minutos</p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Shield className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold">Garantia escrita</h3>
                <p className="text-sm text-muted-foreground">90 dias em mão de obra, conforme CDC</p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Star className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold">4,9/5 estrelas</h3>
                <p className="text-sm text-muted-foreground">+500 avaliações em Curitiba e região</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Perguntas frequentes — {data.bairro}</h2>
            <div className="space-y-3">
              {c.faq.map((f) => (
                <details key={f.q} className="border rounded-xl p-4 bg-card">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Precisa de {data.servicoLabel.toLowerCase()} no {data.bairro} agora?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">A partir de R$ 99,99 (até 30 minutos)</p>
            <a href={`https://wa.me/5541997452053?text=${wpp}`} target="_blank" rel="noopener noreferrer">
              <Button variant="default" size="xl" className="cta-shine gap-2">
                <MessageCircle className="h-5 w-5" />Chamar no WhatsApp
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default BairroServicoPage;
