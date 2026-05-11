import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from "react";
import VideoGameQuizDialog from "@/components/VideoGameQuizDialog";
import {
  Gamepad2,
  AlertTriangle,
  Clock,
  Wrench,
  Truck,
  DollarSign,
  MessageCircle,
  Phone,
  MapPin,
  HardDrive,
  Thermometer,
  Disc,
  Power,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/conserto-video-game`;

/**
 * Imagens REAIS (fotografias) via Unsplash.
 * Cada URL é otimizada (w=1600&q=80) e licenciada Unsplash License.
 */
const HERO_IMG =
  "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1600&q=80"; // PS5 controller real photo
const HERO_IMG_ALT =
  "Console e controle de videogame sobre a bancada de um técnico em Curitiba";
const OG_IMG =
  "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1200&q=80";

const GALERIA = [
  {
    src: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=1200&q=80",
    alt: "Console PlayStation aberto na bancada para manutenção e troca de pasta térmica",
  },
  {
    src: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=80",
    alt: "Xbox preto sobre superfície de madeira em estúdio antes do reparo",
  },
  {
    src: "https://images.unsplash.com/photo-1531390658120-e06b58d826e6?auto=format&fit=crop&w=1200&q=80",
    alt: "Cooler interno e placa de console exposta para limpeza profunda",
  },
  {
    src: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=80",
    alt: "Console Nintendo Switch em mãos para diagnóstico de joy-con drift",
  },
];

const CONSOLES = [
  {
    nome: "PlayStation 5 (PS5 / PS5 Slim / PS5 Pro)",
    desc: "HDMI sem imagem, beep e desliga, cooler ruidoso, leitor que não puxa disco, queda no Wi-Fi.",
  },
  {
    nome: "PlayStation 4 (PS4 Fat / Slim / Pro)",
    desc: "Luz azul piscando (BLOD), superaquecimento, leitor não lê, HDMI quebrado, troca de HD por SSD.",
  },
  {
    nome: "PlayStation 3 (Fat / Slim / Super Slim)",
    desc: "YLOD (luz amarela), leitor blu-ray, troca de pasta térmica, reflow/reballing do GPU/RSX.",
  },
  {
    nome: "Xbox Series X / S",
    desc: "Tela preta com som, controle não pareia, ventoinha alta, ‘sem sinal de vídeo’, atualização travada.",
  },
  {
    nome: "Xbox One (Fat / S / X)",
    desc: "‘Brick’ não liga, fonte queimada, leitor de disco com clack-clack, HDMI sem imagem.",
  },
  {
    nome: "Xbox 360 (Fat / Slim / E)",
    desc: "RROD (luz vermelha), E74, leitor DVD, troca de pasta, reflow/reballing GPU.",
  },
  {
    nome: "Nintendo Switch (OLED / Lite / V2)",
    desc: "Joy-Con drift, dock não envia vídeo, bateria não carrega, tela trincada, microSD não reconhece.",
  },
  {
    nome: "Retro / portáteis (Wii, PSP, GBA, DS)",
    desc: "Fonte, leitor, tela, capacitores, restauração de carcaça e botões.",
  },
];

const ERROS = [
  {
    icon: Power,
    titulo: "Console não liga (BLOD / YLOD / RROD / brick)",
    desc:
      "Falha de fonte, capacitor ou de solda do GPU. Diagnosticamos com multímetro, fonte de bancada e câmera térmica antes de orçar peça.",
  },
  {
    icon: Thermometer,
    titulo: "Esquenta demais e desliga sozinho",
    desc:
      "Pasta térmica vencida, pad térmico ressecado, cooler entupido. Limpeza profunda + pasta térmica de boa qualidade resolve em 90% dos casos.",
  },
  {
    icon: Disc,
    titulo: "Leitor não puxa o disco / leitor sem laser",
    desc:
      "Calibração da lente, troca da correia ou substituição do drive completo (PS4/PS5/Xbox One). Orçamento honesto antes de comprar peça.",
  },
  {
    icon: Wrench,
    titulo: "HDMI sem imagem / IC HDMI queimado",
    desc:
      "Pino do HDMI torto, IC HDMI queimado por surto. Fazemos a troca do conector e do CI quando necessário, com microscópio.",
  },
  {
    icon: HardDrive,
    titulo: "Lentidão e travamentos (carregamento eterno)",
    desc:
      "Setor ruim no HD ou armazenamento cheio. Solução definitiva: troca por SSD + clonagem dos jogos.",
  },
  {
    icon: AlertTriangle,
    titulo: "Joy-Con drift / analógico ‘andando sozinho’",
    desc:
      "Defeito clássico do Switch e PS5 (Dualsense). Substituímos o módulo do analógico (Hall sensor opcional, sem drift no futuro).",
  },
];

const PRECOS = [
  {
    servico: "Coleta + diagnóstico + orçamento",
    preco: "R$ 90,00",
    obs: "Sem compromisso. Abatido na entrada se aprovar o conserto.",
  },
  {
    servico: "Reparo mínimo pré-aprovado",
    preco: "A partir de R$ 300,00",
    obs: "Mão de obra básica + revisão. Peças orçadas separadamente.",
  },
  {
    servico: "Limpeza profunda + pasta térmica (PS4/PS5/Xbox)",
    preco: "R$ 180 – R$ 320",
    obs: "Inclui desmontagem completa, limpeza do cooler e pasta térmica premium.",
  },
  {
    servico: "Troca de leitor blu-ray (PS4/PS5/Xbox One)",
    preco: "R$ 450 – R$ 1.100",
    obs: "Varia conforme modelo e disponibilidade da peça original.",
  },
  {
    servico: "Troca de HDMI (porta) + IC HDMI",
    preco: "R$ 350 – R$ 650",
    obs: "Soldagem com estação BGA e microscópio. Inclui teste em TV.",
  },
  {
    servico: "Reflow / reballing GPU (PS3/Xbox 360)",
    preco: "R$ 380 – R$ 550",
    obs: "Para YLOD, RROD e E74. Resultado garantido por 90 dias.",
  },
  {
    servico: "Troca de analógico Joy-Con / Dualsense",
    preco: "R$ 120 – R$ 220 por módulo",
    obs: "Opção com sensor Hall (sem drift) acima do valor.",
  },
  {
    servico: "Upgrade HD → SSD com clonagem",
    preco: "A partir de R$ 280 + SSD",
    obs: "Veja a página de upgrade SSD para detalhes.",
  },
];

const FAQ = [
  {
    q: "Quanto custa o diagnóstico do videogame em Curitiba?",
    a: "A coleta + diagnóstico + orçamento custa R$ 90,00 e é sem compromisso. Se você aprovar o conserto, esse valor é abatido na entrada do serviço.",
  },
  {
    q: "Qual o valor mínimo do conserto de videogame?",
    a: "O reparo mínimo pré-aprovado é de R$ 300,00 — cobre mão de obra básica e revisão. Peças (cooler, leitor, HDMI, fonte, analógico, SSD) são orçadas separadamente e só compradas após sua aprovação por escrito no WhatsApp.",
  },
  {
    q: "Quanto tempo leva o conserto?",
    a: "Limpezas e pastas térmicas: 2 a 5 dias úteis. Trocas de leitor, HDMI ou reflow: de 7 a 30 dias úteis. Casos que dependem de peça importada (PS5/Xbox Series): até 60 dias úteis. Sempre informamos o prazo real após o diagnóstico.",
  },
  {
    q: "Vocês consertam Xbox 360 ‘luz vermelha’ (RROD) e PS3 ‘luz amarela’ (YLOD)?",
    a: "Sim. Fazemos o procedimento correto de reflow/reballing com estação BGA e pasta térmica premium. Garantia de 90 dias na mão de obra. Para consoles muito antigos avaliamos honestamente se compensa o reparo.",
  },
  {
    q: "Vale a pena trocar o HD do PS4 / Xbox One por SSD?",
    a: "Vale muito. O upgrade reduz o tempo de carregamento dos jogos em 30% a 60% e elimina travamentos. Fazemos a clonagem dos jogos para você não perder nada. Consulte a página dedicada de troca de HD por SSD.",
  },
  {
    q: "Vocês dão garantia?",
    a: "Sim, 90 dias de garantia em mão de obra (CDC) e a garantia da peça conforme o fornecedor (geralmente 90 dias).",
  },
  {
    q: "Atendem qual região?",
    a: "Coleta e entrega em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Outras cidades sob consulta.",
  },
];

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Eletrônicos", item: `${SITE}/eletronicos` },
    { "@type": "ListItem", position: 3, name: "Conserto de Videogame", item: URL },
  ],
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Conserto de Videogame (PS5, PS4, PS3, Xbox, Nintendo Switch)",
  serviceType: "Assistência técnica especializada em consoles",
  provider: {
    "@type": "LocalBusiness",
    name: "Mestre dos Serviços",
    telephone: "+5541997452053",
    image: HERO_IMG,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Curitiba",
      addressRegion: "PR",
      addressCountry: "BR",
    },
  },
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: "90.00",
    description:
      "Coleta + diagnóstico + orçamento sem compromisso. Reparo mínimo pré-aprovado a partir de R$ 300,00.",
  },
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

/** Schema NewsArticle/Article — chave para o Google Discover */
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Conserto de Videogame em Curitiba: PS5, PS4, Xbox e Nintendo Switch — guia completo de defeitos, preços e prazos",
  description:
    "Guia técnico de assistência para PS3, PS4, PS5, Xbox 360/One/Series e Nintendo Switch. Defeitos comuns (YLOD, RROD, BLOD, joy-con drift), preços, prazos e como economizar trocando HD por SSD.",
  image: [HERO_IMG, ...GALERIA.map((g) => g.src)],
  datePublished: "2026-05-10T08:00:00-03:00",
  dateModified: "2026-05-10T08:00:00-03:00",
  author: { "@type": "Organization", name: "Mestre dos Serviços" },
  publisher: {
    "@type": "Organization",
    name: "Mestre dos Serviços",
    logo: {
      "@type": "ImageObject",
      url: `${SITE}/favicon.ico`,
    },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

/** ImageObject schema para cada foto real — Discover prefere imagens com licença/credit */
const imageObjects = [HERO_IMG, ...GALERIA.map((g) => g.src)].map((src, i) => ({
  "@context": "https://schema.org",
  "@type": "ImageObject",
  contentUrl: src,
  url: src,
  caption: i === 0 ? HERO_IMG_ALT : GALERIA[i - 1]?.alt,
  representativeOfPage: i === 0,
  width: 1600,
  height: 1066,
  license: "https://unsplash.com/license",
  acquireLicensePage: "https://unsplash.com/license",
  creditText: "Unsplash photographers (royalty-free)",
  copyrightNotice: "Unsplash License",
}));

const wppMsg = encodeURIComponent(
  "Olá! Preciso de orçamento para conserto de videogame. Modelo, marca e defeito:",
);
const wppUrl = `https://wa.me/5541997452053?text=${wppMsg}`;

const ConsertoVideoGame = () => {
  const [quizOpen, setQuizOpen] = useState(false);
  return (
    <>
      <Helmet>
        <title>
          Conserto de Videogame Curitiba | PS5, PS4, Xbox, Switch — R$ 90 diagnóstico
        </title>
        <meta
          name="description"
          content="Assistência técnica de videogame em Curitiba e região: PS5, PS4, PS3, Xbox Series, Xbox One, Xbox 360 e Nintendo Switch. Diagnóstico R$ 90, reparo a partir de R$ 300. Prazo 15 a 60 dias úteis."
        />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Conserto de Videogame Curitiba | PS5, PS4, Xbox, Nintendo Switch"
        />
        <meta
          property="og:description"
          content="YLOD, RROD, BLOD, leitor com defeito, joy-con drift, troca de HD por SSD. Diagnóstico honesto e garantia escrita."
        />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={OG_IMG} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={OG_IMG} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="preload" as="image" href={HERO_IMG} fetchPriority="high" />
        <script type="application/ld+json">{JSON.stringify(service)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        {imageObjects.map((io, i) => (
          <script key={`io-${i}`} type="application/ld+json">{JSON.stringify(io)}</script>
        ))}
      </Helmet>

      <Header />

      <main>
        {/* Hero com IMAGEM REAL grande (Discover prefere figuras 1200px+) */}
        <section className="relative bg-hero overflow-hidden">
          <img
            src={HERO_IMG}
            alt={HERO_IMG_ALT}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent" />
          <div className="container max-w-4xl text-center relative py-16 md:py-24">
            <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4">
              <Gamepad2 className="h-4 w-4" />
              <span className="text-sm font-medium">Assistência Técnica de Videogame</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Conserto de Videogame em Curitiba — PS5, PS4, Xbox e Nintendo Switch
            </h1>
            <p className="text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto">
              YLOD, RROD, BLOD, leitor que não puxa disco, joy-con drift, HDMI sem imagem,
              troca de HD por SSD. Diagnóstico honesto, orçamento{" "}
              <strong className="text-secondary">sem compromisso (R$ 90)</strong> e reparo a partir
              de <strong className="text-secondary">R$ 300</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button
                size="lg"
                onClick={() => setQuizOpen(true)}
                className="cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <Gamepad2 className="h-5 w-5" /> Quiz rápido (3 passos)
              </Button>
              <a href="tel:+5541997452053">
                <Button
                  variant="outline"
                  size="lg"
                  className="cta-shine gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Phone className="h-5 w-5" />
                  (41) 99745-2053
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Cards de destaque */}
        <section className="py-10 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Truck className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Coleta + diagnóstico</h3>
                <p className="text-sm text-muted-foreground">
                  R$ 90,00 — sem compromisso. Abatido se aprovar o conserto.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Wrench className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Reparo a partir de R$ 300</h3>
                <p className="text-sm text-muted-foreground">
                  Mínimo pré-aprovado de mão de obra. Peças orçadas à parte.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Prazo: 15 a 60 dias úteis</h3>
                <p className="text-sm text-muted-foreground">
                  Depende da disponibilidade da peça (leitor, HDMI, GPU).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Consoles atendidos */}
        <section id="consoles" className="py-12 bg-background scroll-mt-20">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Consoles que consertamos
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Atendemos toda a linha Sony, Microsoft e Nintendo — atuais e retro — com peças testadas e
              ferramental profissional (estação BGA, microscópio, câmera térmica).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CONSOLES.map((c) => (
                <div
                  key={c.nome}
                  className="flex items-start gap-3 p-4 bg-muted/40 rounded-xl border card-lift"
                >
                  <Gamepad2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm md:text-base">{c.nome}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Galeria de fotos REAIS */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Bancada de manutenção — fotos reais
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {GALERIA.map((g) => (
                <figure key={g.src} className="rounded-xl overflow-hidden border bg-card">
                  <img
                    src={g.src}
                    alt={g.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </figure>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Imagens ilustrativas de bancadas e consoles reais — fotografias de profissionais
              (Unsplash). Não utilizamos imagens geradas por IA.
            </p>
          </div>
        </section>

        {/* Erros comuns */}
        <section id="erros" className="py-12 bg-background scroll-mt-20">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Erros e defeitos mais comuns em videogames
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              90% dos defeitos que recebemos se enquadram em uma destas seis categorias. Em todos
              os casos o diagnóstico é feito antes de qualquer compra de peça.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ERROS.map((e) => (
                <div
                  key={e.titulo}
                  className="flex items-start gap-3 p-4 bg-muted/40 rounded-xl border card-lift"
                >
                  <e.icon className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm md:text-base">{e.titulo}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bloco SSD com link para página dedicada */}
        <section className="py-12 bg-secondary/10 border-y">
          <div className="container max-w-4xl">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1000&q=80"
                alt="SSD M.2 sendo instalado em placa-mãe — atualização de armazenamento"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="w-full md:w-1/2 aspect-[4/3] object-cover rounded-xl border"
              />
              <div>
                <div className="inline-flex items-center gap-2 bg-secondary/30 px-3 py-1 rounded-full text-xs mb-2">
                  <HardDrive className="h-3.5 w-3.5" />
                  Upgrade recomendado
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                  Troque o HD do seu PS4 ou Xbox One por SSD
                </h2>
                <p className="text-muted-foreground mb-4">
                  Reduza em até 60% o tempo de carregamento dos jogos, elimine travamentos e ganhe
                  silêncio. Fazemos a clonagem completa do seu HD — você não perde nenhum jogo,
                  save ou conta.
                </p>
                <Link to="/troca-hd-ssd-videogame">
                  <Button variant="default" size="lg" className="gap-2">
                    <HardDrive className="h-5 w-5" /> Ver guia e preços do upgrade SSD
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Preços */}
        <section id="precos" className="py-12 bg-muted/30 scroll-mt-20">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Preços e prazos — conserto de videogame
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Valores de referência para Curitiba e região. O orçamento final é fechado após o
              diagnóstico e <strong>sempre aprovado por você antes da execução</strong>, conforme o
              Código de Defesa do Consumidor.
            </p>
            <div className="bg-card rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left p-3">Serviço</th>
                    <th className="text-left p-3">Valor</th>
                    <th className="text-left p-3 hidden md:table-cell">Observação</th>
                  </tr>
                </thead>
                <tbody>
                  {PRECOS.map((p) => (
                    <tr key={p.servico} className="border-t">
                      <td className="p-3 font-medium">{p.servico}</td>
                      <td className="p-3 text-secondary font-semibold whitespace-nowrap">
                        {p.preco}
                      </td>
                      <td className="p-3 text-muted-foreground hidden md:table-cell">{p.obs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-start gap-2 text-xs bg-secondary/10 border border-secondary/30 rounded-lg p-3">
              <DollarSign className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
              <p className="text-foreground/80">
                <strong>Política transparente:</strong> nenhuma peça é trocada sem sua aprovação por
                escrito (WhatsApp). Se desistir do conserto após o diagnóstico, você paga apenas os
                R$ 90 da coleta. Veja os{" "}
                <Link to="/termos-orcamento-pre-aprovado" className="underline font-medium">
                  Termos completos
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-12 bg-background scroll-mt-20">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Perguntas frequentes — Conserto de videogame
            </h2>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="border rounded-xl p-4 bg-card">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Área atendida */}
        <section className="py-10 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-secondary" /> Área de coleta e entrega
            </h2>
            <p className="text-muted-foreground mb-3 text-sm">
              Coleta e entrega em domicílio do videogame em:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { c: "Curitiba", to: "/conserto-tv-curitiba" },
                { c: "São José dos Pinhais", to: "/conserto-tv-sao-jose-dos-pinhais" },
                { c: "Pinhais", to: "/conserto-tv-pinhais" },
                { c: "Colombo", to: "/conserto-tv-colombo" },
                { c: "Araucária", to: "/araucaria" },
                { c: "Campo Largo", to: "/campo-largo" },
              ].map((x) => (
                <Link
                  key={x.c}
                  to={x.to}
                  className="px-3 py-1.5 bg-card hover:bg-secondary/30 transition-colors rounded-full text-sm border"
                >
                  📍 {x.c}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-12 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Seu console travando, esquentando ou não ligando?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              Diagnóstico em até 24h após a coleta. Orçamento sem compromisso por R$ 90,00.
            </p>
            <a href={wppUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="default" size="xl" className="cta-shine gap-2">
                <MessageCircle className="h-5 w-5" /> Pedir orçamento agora
              </Button>
            </a>
          </div>
        </section>
      </main>

      <PriceWhatsAppCTA />

      <Footer />
      <WhatsAppFloat />
      <VideoGameQuizDialog
        open={quizOpen}
        onOpenChange={setQuizOpen}
        contextLabel="Conserto de Videogame — Curitiba e Região"
      />
    </>
  );
};

export default ConsertoVideoGame;