import { Helmet } from "@/lib/helmet-compat";
import SsrJsonLd from "./SsrJsonLd";
import { Link, useParams } from "@/lib/router-compat";
import NotFound from "@/pages/NotFound";
import { MapPin, Check, Star, Clock, Shield } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import MidPriceCTA from "./MidPriceCTA";
import PriceWhatsAppCTA from "./PriceWhatsAppCTA";
import Testimonials from "./Testimonials";
import LocalServiceGallery from "./LocalServiceGallery";
import { getLocalFaqs } from "@/data/localFaqs";
import type { BairroServicoEntry } from "@/data/bairroServicos";
import { SERVICOS_BAIRRO, getBairroEntry, getOutrosBairrosMesmoServico } from "@/data/bairroServicos";
import { getBairrosVizinhos, getRegiao, REGIAO_LABEL } from "@/data/bairroVizinhos";
import { trackClick } from "@/lib/track";
import { warmRoute } from "@/lib/warmRoute";
import { NAP } from "@/data/nap";

const SITE = "https://www.mestredosservicos.com.br";

const SERVICO_CONTEUDO: Record<string, { intro: string; itens: string[]; faq: { q: string; a: string }[] }> = {
  eletricista: {
    intro: "Atendimento elétrico residencial e comercial com profissional NR-10. Diagnóstico, instalação de tomadas, troca de disjuntor, fiação e quadro de luz.",
    itens: ["Troca de disjuntor e DR", "Instalação de tomadas e interruptores", "Diagnóstico de curto-circuito", "Quadro de distribuição", "Aterramento e SPDA"],
    faq: [
      { q: "Quanto custa um eletricista?", a: "A partir de R$ 99,99 para serviços de até 30 minutos. Visita técnica e orçamento gratuitos." },
      { q: "Atendem urgência elétrica?", a: "Sim, atendimento rápido em até 90 minutos no bairro pelo WhatsApp." },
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
  telephone: NAP.telephone,
  priceRange: NAP.priceRange,
  image: `${SITE}/og-image.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: data.cidade,
    addressRegion: "PR",
    addressCountry: "BR",
    streetAddress: `Atendimento em domicílio - ${data.bairro}`,
  },
  geo: { "@type": "GeoCoordinates", latitude: data.cityLat, longitude: data.cityLng },
  areaServed: [
    { "@type": "Place", name: `${data.bairro}, ${data.cidade}` },
    { "@type": "City", name: data.cidade, address: { "@type": "PostalAddress", addressRegion: "PR", addressCountry: "BR" } },
  ],
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "07:00", closes: "22:00",
  }],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "127" },
});

// Service schema explícito para o cruzamento serviço × bairro × cidade.
const serviceSchema = (data: BairroServicoEntry) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE}${data.path}#service`,
  name: `${data.servicoLabel} no ${data.bairro}, ${data.cidade}`,
  serviceType: data.servicoLabel,
  url: `${SITE}${data.path}`,
  // Referência pura por @id: o nó LocalBusiness completo é declarado uma única
  // vez no grafo desta rota — evita duplicar a entidade de negócio.
  provider: { "@id": `${SITE}${data.path}#business` },
  areaServed: [
    { "@type": "Place", name: `${data.bairro}, ${data.cidade}` },
    { "@type": "City", name: data.cidade },
    { "@type": "AdministrativeArea", name: "Paraná" },
  ],
  offers: {
    "@type": "Offer",
    price: "99.99",
    priceCurrency: "BRL",
    description: "A partir de R$ 99,99 por até 30 minutos",
  },
});

interface BairroServicoPageProps {
  data?: BairroServicoEntry;
}

const BairroServicoPage = ({ data: dataProp }: BairroServicoPageProps = {}) => {
  const params = useParams<{ slug?: string }>();
  // Quando a página é montada via rota wildcard `/local/:slug`, resolvemos
  // a entrada a partir do dataset BAIRRO_SERVICOS (carregado neste chunk).
  const data = dataProp ?? getBairroEntry(params.slug ?? "");
  if (!data) {
    // Slug inexistente: renderiza o NotFound diretamente. Navegar para "/404"
    // (rota que não existe) causava loop de redirecionamento no cliente.
    return <NotFound />;
  }
  const c = SERVICO_CONTEUDO[data.servicoKey];
  const title = `${data.servicoLabel} no ${data.bairro} - ${data.cidade} | Mestre dos Serviços`;
  const description = `${data.servicoLabel} no bairro ${data.bairro}, ${data.cidade}: ${c.intro.slice(0, 100)} A partir de R$ 99,99.`;
  const url = `${SITE}${data.path}`;

  // Mensagens variantes por cidade (otimizadas para conversão)
  const cityMsg: Record<string, string> = {
    "São José dos Pinhais": `Olá! Quero um orçamento rápido de ${data.servicoLabel} no ${data.bairro} (São José dos Pinhais). Pode atender hoje?`,
    "Curitiba": `Olá! Preciso de ${data.servicoLabel} no ${data.bairro}, Curitiba. Quanto fica e qual o prazo de atendimento?`,
    "Pinhais": `Olá! Preciso de ${data.servicoLabel} no ${data.bairro} (Pinhais). Conseguem ir hoje?`,
    "Colombo": `Olá! Quero orçamento de ${data.servicoLabel} no ${data.bairro}, Colombo. Atende rápido?`,
  };
  // CTA label otimizado por cidade (mantemos para tracking/contexto)
  const ctaLabel = data.cidade === "São José dos Pinhais"
    ? `Orçamento agora no WhatsApp — ${data.bairro} / SJP`
    : data.cidade === "Curitiba"
      ? `Falar agora — ${data.servicoLabel} no ${data.bairro}`
      : `Orçamento rápido no WhatsApp — ${data.bairro}`;

  // Bairros vizinhos (mesma regional) — links internos de proximidade real.
  const vizinhos = getBairrosVizinhos(data.servicoKey, data.bairroSlug, data.citySlug, 8);
  const regiaoKey = getRegiao(data.bairroSlug);
  const regiaoLabel = regiaoKey ? REGIAO_LABEL[regiaoKey] : data.cidade;
  const vizinhosNomes = vizinhos.slice(0, 4).map((b) => b.bairro).join(", ");

  // FAQ extra com perguntas locais (bairro × cidade)
  const faqLocal = [
    {
      q: `Vocês atendem ${data.servicoLabel.toLowerCase()} em todo o bairro ${data.bairro}?`,
      a: `Sim. Cobrimos todo o bairro ${data.bairro} em ${data.cidade} e ruas vizinhas, sem custo extra de deslocamento dentro da região.`,
    },
    {
      q: `Qual o prazo de atendimento de ${data.servicoLabel.toLowerCase()} no ${data.bairro}?`,
      a: `Para emergências no ${data.bairro} (${data.cidade}), conseguimos enviar profissional em até 90 minutos. Para serviços agendados, normalmente no mesmo dia ou no dia seguinte.`,
    },
    {
      q: `Aceitam pagamento no Pix e cartão no ${data.bairro}?`,
      a: `Sim. Aceitamos Pix, dinheiro e cartão de débito/crédito (até 3x sem juros) direto com o profissional no ${data.bairro}, ${data.cidade}.`,
    },
    {
      q: `Vocês emitem nota fiscal e dão garantia em ${data.cidade}?`,
      a: `Sim. Emitimos nota fiscal eletrônica e oferecemos garantia escrita de 90 dias em mão de obra, conforme o Código de Defesa do Consumidor.`,
    },
  ];
  if (vizinhosNomes) {
    faqLocal.push({
      q: `Quais bairros vizinhos ao ${data.bairro} vocês também atendem?`,
      a: `Na mesma rota do ${data.bairro} (${regiaoLabel}) atendemos também ${vizinhosNomes}. Como os deslocamentos são curtos dentro da região, o encaixe no mesmo dia costuma ser mais fácil.`,
    });
  }
  const faqBase = [...c.faq, ...faqLocal];
  const faqAll = [
    ...faqBase,
    ...getLocalFaqs({
      city: data.cidade,
      neighborhood: data.bairro,
      service: data.servicoLabel,
    }).filter((g) => !faqBase.some((f) => f.q === g.q)),
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqAll.map((f) => ({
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

  // Outros serviços disponíveis no mesmo bairro (cross-link)
  const outrosServicosNoBairro = SERVICOS_BAIRRO
    .filter((s) => s.key !== data.servicoKey)
    .map((s) => ({
      label: s.label,
      path: `/local/${s.key}-${data.bairroSlug}-${data.citySlug}`,
    }));

  // Outros bairros com o mesmo serviço: prioriza vizinhos da mesma regional
  // e só recorre ao fallback por cidade quando a regional não é conhecida.
  const outrosBairrosMesmoServico = vizinhos.length
    ? vizinhos
    : getOutrosBairrosMesmoServico(data.servicoKey, data.bairroSlug, data.citySlug, 8);

  // Prefetch idempotente do próprio chunk (garante cache pronto para navegação lateral).
  const prefetchBairro = (path: string) => {
    // /local/:slug compartilha o mesmo componente (este arquivo), então basta reaquecer.
    void warmRoute(path);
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
        {/* Entidades comerciais e FAQ legadas preservadas; breadcrumb tem emissão SSR própria abaixo. */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [localBusinessSchema(data), serviceSchema(data), faqSchema].map(
              ({ "@context": _ctx, ...node }) => node,
            ),
          })}
        </script>
      </Helmet>
      <SsrJsonLd data={breadcrumb} />
      <Header />
      <main id="main-content">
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
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService={data.servicoLabel}
                defaultCity={data.cidade}
                defaultNeighborhood={data.bairro}
                label={ctaLabel}
                placement="hero"
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/70"
              />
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

        {/* CTA direto: preço fixo R$ 99,99 + até 30 min — logo abaixo do hero */}
        <PriceWhatsAppCTA
          service={data.servicoLabel}
          city={data.cidade}
          neighborhood={data.bairro}
          surface="bairro_servico_price_cta"
          heading={`${data.servicoLabel} no ${data.bairro} — orçamento agora`}
        />

        {/* Âncoras de navegação rápida dentro da página */}
        <nav
          aria-label={`Navegação ${data.servicoLabel} ${data.bairro}`}
          className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b"
        >
          <div className="container overflow-x-auto">
            <ul className="flex gap-2 py-2 text-sm whitespace-nowrap">
              {[
                { href: "#servicos", label: `O que fazemos no ${data.bairro}` },
                { href: "#beneficios", label: "Por que nos contratar" },
                { href: "#faq", label: "Perguntas frequentes" },
                { href: "#servicos-no-bairro", label: "Serviços no bairro" },
                { href: "#atendemos-este-bairro", label: "Atendemos este bairro" },
                { href: "#contato", label: "Falar agora" },
              ].map((a) => (
                <li key={a.href}>
                  <a
                    href={a.href}
                    onClick={() => trackClick({ event: "anchor_click", surface: "bairro_anchor_nav", label: a.label, neighborhood: data.bairro, city: data.cidade })}
                    className="inline-block px-3 py-1.5 rounded-full bg-muted hover:bg-secondary/30 transition-colors"
                  >
                    {a.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <section id="servicos" className="py-12 bg-background scroll-mt-20">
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

        <section id="beneficios" className="py-12 bg-muted/30 scroll-mt-20">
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

        <LocalServiceGallery
          city={data.cidade}
          neighborhood={data.bairro}
          count={4}
          title={`${data.servicoLabel} em ${data.bairro}: fotos de atendimentos`}
        />

        <section id="faq" className="py-12 bg-background scroll-mt-20">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Perguntas frequentes — {data.bairro}</h2>
            <div className="space-y-3">
              {faqAll.map((f) => (
                <details key={f.q} className="border rounded-xl p-4 bg-card">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Serviços no bairro: cruzamento serviço × bairro */}
        <section
          id="servicos-no-bairro"
          className="py-12 bg-muted/30 scroll-mt-20"
          aria-labelledby="servicos-no-bairro-titulo"
        >
          <div className="container max-w-5xl">
            <h2
              id="servicos-no-bairro-titulo"
              className="font-display text-2xl md:text-3xl font-bold text-center mb-3"
            >
              Serviços no bairro {data.bairro}
            </h2>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
              Além de {data.servicoLabel.toLowerCase()}, atendemos outros serviços no <strong>{data.bairro}</strong>, em {data.cidade}.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {outrosServicosNoBairro.map((s) => (
                <Link
                  key={s.path}
                  to={s.path}
                  title={`${s.label} no ${data.bairro}, ${data.cidade}`}
                  onClick={() =>
                    trackClick({
                      event: "bairro_cross_service_click",
                      surface: "bairro_servicos_no_bairro",
                      label: s.label,
                      neighborhood: data.bairro,
                      city: data.cidade,
                    })
                  }
                  className="flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all"
                >
                  <Check className="h-4 w-4 text-secondary shrink-0" />
                  <span className="text-sm">{s.label} no {data.bairro}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Atendemos este bairro: bairros vizinhos com o mesmo serviço */}
        <section
          id="atendemos-este-bairro"
          className="py-12 bg-background border-t border-border/40 scroll-mt-20"
          aria-labelledby="atendemos-este-bairro-titulo"
        >
          <div className="container max-w-5xl">
            <h2
              id="atendemos-este-bairro-titulo"
              className="font-display text-2xl md:text-3xl font-bold text-center mb-3"
            >
              Atendemos este bairro: {data.bairro}, {data.cidade}
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Cobrimos todo o {data.bairro} e os bairros vizinhos da {regiaoLabel}. Como as rotas
              da região são curtas, o mesmo profissional costuma atender {data.bairro} e os bairros
              ao lado no mesmo turno. Veja {data.servicoLabel.toLowerCase()} nos bairros próximos:
            </p>
            {outrosBairrosMesmoServico.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {outrosBairrosMesmoServico.map((b) => (
                  <Link
                    key={b.path}
                    to={b.path}
                    title={`${data.servicoLabel} no ${b.bairro}, ${b.cidade}`}
                    onPointerEnter={() => prefetchBairro(b.path)}
                    onFocus={() => prefetchBairro(b.path)}
                    onClick={() =>
                      trackClick({
                        event: "bairro_cross_neighborhood_click",
                        surface: "bairro_atendemos_este_bairro",
                        label: b.bairro,
                        service: data.servicoLabel,
                        city: b.cidade,
                        neighborhood: b.bairro,
                      })
                    }
                    className="flex items-center gap-2 bg-card rounded-xl p-3 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all"
                  >
                    <MapPin className="h-4 w-4 text-secondary shrink-0" />
                    <span className="text-sm">{data.servicoLabel} no {b.bairro}</span>
                  </Link>
                ))}
              </div>
            )}
            <div className="mt-6 text-center">
              <Link
                to={`/${data.citySlug}`}
                className="text-primary hover:underline font-medium"
              >
                Ver todos os bairros atendidos em {data.cidade} →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA padrão de meio de página */}
        <MidPriceCTA
          service={data.servicoLabel}
          city={data.cidade}
          neighborhood={data.bairro}
        />

        {/* Depoimentos filtrados por bairro (fallback p/ globais quando vazio) */}
        <Testimonials
          cidade={data.cidade}
          bairroSlug={data.bairroSlug}
          title={`O que dizem clientes de ${data.bairro}`}
        />

        <section id="contato" className="py-12 bg-secondary scroll-mt-20">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Precisa de {data.servicoLabel.toLowerCase()} no {data.bairro} agora?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">A partir de R$ 99,99 (até 30 minutos)</p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService={data.servicoLabel}
                defaultCity={data.cidade}
                defaultNeighborhood={data.bairro}
                label={ctaLabel}
                placement="final"
                variant="default"
                size="xl"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default BairroServicoPage;
