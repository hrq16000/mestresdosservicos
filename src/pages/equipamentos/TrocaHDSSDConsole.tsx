import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  HardDrive,
  Zap,
  ShieldCheck,
  Clock,
  AlertTriangle,
  MessageCircle,
  Phone,
  CheckCircle2,
  Gauge,
  Database,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Button } from "@/components/ui/button";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/troca-hd-ssd-videogame`;

const HERO_IMG =
  "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1600&q=80";
const HERO_IMG_ALT =
  "Técnico instalando SSD M.2 em videogame para upgrade de armazenamento";

const GALERIA = [
  {
    src: "https://images.unsplash.com/photo-1593344484962-796055d4a3a4?auto=format&fit=crop&w=1200&q=80",
    alt: "SSD SATA 2.5 polegadas pronto para instalação no PS4",
  },
  {
    src: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
    alt: "PlayStation 4 aberto para troca do HD interno por SSD",
  },
  {
    src: "https://images.unsplash.com/photo-1624705013725-3754f2bf85ad?auto=format&fit=crop&w=1200&q=80",
    alt: "SSD NVMe M.2 utilizado para expansão de memória do PS5",
  },
];

const COMPATIBILIDADE = [
  {
    console: "PlayStation 4 (Fat / Slim / Pro)",
    tipo: "SSD SATA 2.5\" (até 4 TB)",
    ganho: "Até 60% mais rápido em loadings (GTA V, Spider-Man, Elden Ring).",
  },
  {
    console: "PlayStation 5 / PS5 Slim / PS5 Pro",
    tipo: "SSD NVMe M.2 PCIe 4.0 com dissipador (até 8 TB)",
    ganho: "Expansão oficial homologada pela Sony. Velocidade ≥ 5.500 MB/s.",
  },
  {
    console: "Xbox One (Fat / S / X)",
    tipo: "SSD SATA 2.5\" interno ou USB 3.0 externo (até 4 TB)",
    ganho: "Reduz tempo de boot pela metade e elimina pop-in de texturas.",
  },
  {
    console: "Xbox Series X / S",
    tipo: "Cartão de expansão Seagate/WD oficial 1–2 TB",
    ganho: "Único formato compatível com jogos Optimized for Series X|S.",
  },
  {
    console: "Nintendo Switch / OLED / Lite",
    tipo: "MicroSD UHS-I (até 1 TB) — não há SSD interno",
    ganho: "Permite instalar 5x mais jogos baixados sem travamento.",
  },
];

const PASSOS = [
  "Backup completo do HD original (saves, contas, capturas).",
  "Clonagem bit-a-bit dos jogos para o novo SSD (você não baixa nada de novo).",
  "Substituição física com chave Torx adequada e antiestática.",
  "Reinstalação do firmware do console (PS4/PS5/Xbox quando necessário).",
  "Bateria de testes em 4 jogos pesados antes de devolver.",
  "Garantia de 90 dias na mão de obra + garantia do SSD do fabricante.",
];

const ERROS_RESOLVIDOS = [
  "‘CE-34878-0’ no PS4 (travamento de aplicativo)",
  "Loadings demorados (mais de 1 minuto para abrir o jogo)",
  "Console emitindo barulho de HD ‘arranhando’",
  "‘Não foi possível iniciar o PS4’ (HD com setores ruins)",
  "Xbox One com erro E101 / E102 ao iniciar",
  "Travamentos aleatórios em jogos online (Fortnite, Warzone, FIFA)",
];

const PRECOS = [
  {
    servico: "Mão de obra: troca + clonagem (PS4 / Xbox One)",
    preco: "A partir de R$ 280,00",
    obs: "Não inclui o SSD. Você pode trazer o seu ou comprarmos pelo melhor preço.",
  },
  {
    servico: "SSD SATA 2.5\" 1 TB (Kingston / Crucial / WD)",
    preco: "R$ 380 – R$ 480",
    obs: "Marca e velocidade conforme estoque do dia.",
  },
  {
    servico: "SSD NVMe M.2 PCIe 4.0 1 TB com dissipador (PS5)",
    preco: "R$ 650 – R$ 950",
    obs: "Modelos homologados Sony (WD Black SN850, Samsung 980 Pro, etc.).",
  },
  {
    servico: "Cartão de expansão Xbox Series X|S 1 TB",
    preco: "R$ 1.200 – R$ 1.600",
    obs: "Único formato compatível com a geração Series. Lacrado, com NF.",
  },
  {
    servico: "MicroSD 256 GB / 512 GB / 1 TB (Switch)",
    preco: "R$ 110 – R$ 480",
    obs: "SanDisk / Samsung Evo Plus, originais com garantia de 5 anos.",
  },
];

const FAQ = [
  {
    q: "Vou perder meus jogos e saves trocando o HD pelo SSD?",
    a: "Não. Fazemos a clonagem bit-a-bit do seu HD para o novo SSD. Você liga o console e tudo está exatamente como antes — saves, contas PSN/Xbox Live, capturas e jogos instalados.",
  },
  {
    q: "Quanto tempo demora a troca do HD pelo SSD?",
    a: "O serviço completo (backup, clonagem, instalação, testes) leva de 1 a 3 dias úteis. Em casos com HD muito danificado pode levar até 7 dias úteis para recuperar todos os arquivos.",
  },
  {
    q: "Trocar o HD por SSD perde a garantia da Sony / Microsoft?",
    a: "No PS4, PS5 e Xbox One a substituição do armazenamento é prevista pelo fabricante (não rompe lacre crítico). No Xbox Series X|S a expansão é feita pelo slot oficial — sem qualquer impacto na garantia.",
  },
  {
    q: "Qual SSD vocês recomendam para o PS4?",
    a: "Kingston A400, Crucial BX500 ou WD Green de 480 GB a 2 TB — equilíbrio entre preço, durabilidade e velocidade. Para quem joga muito online recomendamos o WD Blue 3D NAND ou Samsung 870 EVO.",
  },
  {
    q: "E para o PS5? Qualquer SSD M.2 serve?",
    a: "Não. Tem que ser NVMe PCIe 4.0, com dissipador, velocidade mínima de leitura de 5.500 MB/s. Modelos validados pela Sony: WD Black SN850, Samsung 980 Pro, Seagate FireCuda 530, Corsair MP600 Pro LPX.",
  },
  {
    q: "Vocês fazem em domicílio?",
    a: "Em alguns casos sim, em Curitiba. O ideal é a coleta em casa (R$ 90 com diagnóstico) e devolução com tudo testado em bancada — fica mais seguro e mais rápido.",
  },
  {
    q: "E se o SSD apresentar defeito depois?",
    a: "Os SSDs vendidos por nós têm garantia direta do fabricante (3 a 5 anos). Nossa mão de obra tem 90 dias de garantia, conforme o CDC.",
  },
  {
    q: "Quanto tempo a mais um HD mecânico dura comparado a um SSD?",
    a: "É o contrário: o SSD dura mais. HDs mecânicos de console têm vida útil estimada de 3 a 5 anos sob uso de gamer; SSDs SATA modernos chegam facilmente a 8–10 anos com a mesma carga, e ainda são mais resistentes a quedas e vibrações.",
  },
  {
    q: "O SSD esquenta mais e prejudica o console?",
    a: "Não. SSDs SATA dissipam menos calor que HDs mecânicos. No PS5, o SSD M.2 NVMe exige um dissipador (heatsink) — sempre instalamos modelos compatíveis homologados pela Sony para manter a temperatura segura.",
  },
  {
    q: "Tem algum jogo que NÃO ganha velocidade com SSD?",
    a: "Praticamente todos ganham, mas títulos com streaming pesado de assets (Spider-Man, Ratchet & Clank, GTA V, Elden Ring, Forza Horizon) sentem o ganho mais forte. Jogos antigos ou indies podem mostrar pouca diferença visível.",
  },
  {
    q: "Posso usar SSD externo via USB no PS4 e Xbox One?",
    a: "Pode, e é a opção mais barata: ganho real entre 30% e 45%. O ganho máximo (até 60%) só sai com SSD interno SATA. Para Xbox Series X|S é obrigatório o cartão de expansão oficial.",
  },
];

const COMPARATIVO = [
  { metric: "Tempo médio de carregamento (PS4)", hd: "55 s – 110 s", ssd: "20 s – 40 s" },
  { metric: "Boot do console", hd: "30 s – 45 s", ssd: "12 s – 18 s" },
  { metric: "Instalação de jogo de 50 GB", hd: "18 – 25 min", ssd: "10 – 15 min" },
  { metric: "Travamentos / engasgos", hd: "Frequentes em mundos abertos", ssd: "Raros ou inexistentes" },
  { metric: "Resistência a quedas/vibração", hd: "Baixa (tem disco e cabeça móvel)", ssd: "Alta (sem partes móveis)" },
  { metric: "Ruído", hd: "Audível (clique e zumbido)", ssd: "Silencioso" },
  { metric: "Vida útil estimada", hd: "3 – 5 anos sob uso pesado", ssd: "8 – 10 anos sob uso pesado" },
  { metric: "Consumo de energia", hd: "≈ 6 W", ssd: "≈ 2 W" },
];

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Conserto de Videogame", item: `${SITE}/conserto-video-game` },
    { "@type": "ListItem", position: 3, name: "Troca de HD por SSD", item: URL },
  ],
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Troca de HD por SSD em Videogames (PS4, PS5, Xbox)",
  serviceType: "Upgrade de armazenamento de console",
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
    price: "280.00",
    description:
      "Mão de obra de troca + clonagem do HD para SSD a partir de R$ 280,00. SSD orçado separadamente.",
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

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Troca de HD por SSD no PS4, PS5 e Xbox: ganhe até 60% de velocidade sem perder seus jogos",
  description:
    "Guia completo de upgrade de armazenamento para PlayStation e Xbox: compatibilidade, preços, ganho real de desempenho e como fazer a clonagem sem perder saves e contas.",
  image: [HERO_IMG, ...GALERIA.map((g) => g.src)],
  datePublished: "2026-05-10T08:00:00-03:00",
  dateModified: "2026-05-10T08:00:00-03:00",
  author: { "@type": "Organization", name: "Mestre dos Serviços" },
  publisher: {
    "@type": "Organization",
    name: "Mestre dos Serviços",
    logo: { "@type": "ImageObject", url: `${SITE}/favicon.ico` },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const wppMsg = encodeURIComponent(
  "Olá! Quero trocar o HD do meu videogame por SSD. Modelo do console e capacidade desejada:",
);
const wppUrl = `https://wa.me/5541997452053?text=${wppMsg}`;

const TrocaHDSSDConsole = () => {
  return (
    <>
      <Helmet>
        <title>
          Troca de HD por SSD no PS4, PS5 e Xbox em Curitiba | Sem perder jogos
        </title>
        <meta
          name="description"
          content="Upgrade de HD para SSD em PlayStation e Xbox em Curitiba. Clonagem completa (não perde saves), até 60% mais rápido em loadings. Mão de obra a partir de R$ 280 + SSD."
        />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Troca de HD por SSD no PS4, PS5 e Xbox — guia completo"
        />
        <meta
          property="og:description"
          content="Compatibilidade, preços, ganho real de desempenho e clonagem sem perder seus jogos. Curitiba e região."
        />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={HERO_IMG} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={HERO_IMG} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="preload" as="image" href={HERO_IMG} fetchPriority="high" />
        <script type="application/ld+json">{JSON.stringify(service)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      <Header />

      <main>
        {/* Hero */}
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
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Upgrade SSD para PS4, PS5 e Xbox</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Troque o HD do seu videogame por SSD — até 60% mais rápido
            </h1>
            <p className="text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto">
              Loadings curtíssimos, fim dos travamentos e sem perder nada. Fazemos a clonagem
              completa do seu HD em Curitiba e região. Mão de obra a partir de{" "}
              <strong className="text-secondary">R$ 280</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <WhatsAppCTAButton
                defaultService="Upgrade SSD videogame"
                label="Pedir orçamento no WhatsApp"
                size="lg"
                noticeClassName="text-primary-foreground/70"
              />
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

        {/* Benefícios */}
        <section className="py-10 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Gauge className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Até 60% mais rápido</h3>
                <p className="text-sm text-muted-foreground">
                  Loadings de minutos viram segundos em jogos pesados.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Database className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Clonagem total</h3>
                <p className="text-sm text-muted-foreground">
                  Não perde saves, contas PSN/Xbox Live nem jogos baixados.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <ShieldCheck className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Garantia de 90 dias</h3>
                <p className="text-sm text-muted-foreground">
                  Mão de obra (CDC) + garantia de fábrica do SSD (3 a 5 anos).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section className="py-12 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Como é o serviço — fotos reais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
              Fotografias profissionais — não utilizamos imagens geradas por IA.
            </p>
          </div>
        </section>

        {/* Compatibilidade */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Qual SSD serve para o seu console?
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Tabela rápida de compatibilidade. Use como guia, mas confirme com a gente antes de
              comprar.
            </p>
            <div className="bg-card rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left p-3">Console</th>
                    <th className="text-left p-3">Tipo de SSD</th>
                    <th className="text-left p-3 hidden md:table-cell">Ganho real</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPATIBILIDADE.map((c) => (
                    <tr key={c.console} className="border-t">
                      <td className="p-3 font-medium">{c.console}</td>
                      <td className="p-3 text-secondary font-semibold">{c.tipo}</td>
                      <td className="p-3 text-muted-foreground hidden md:table-cell">{c.ganho}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Comparativo HD x SSD */}
        <section className="py-12 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              HD mecânico × SSD: ganhos reais comparados
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Números medidos em bancada com PS4 Slim e Xbox One S — variam por jogo, mas a tendência
              é consistente em todos os modelos compatíveis.
            </p>
            <div className="bg-card rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left p-3">Métrica</th>
                    <th className="text-left p-3">HD mecânico (original)</th>
                    <th className="text-left p-3">SSD (após upgrade)</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARATIVO.map((c) => (
                    <tr key={c.metric} className="border-t">
                      <td className="p-3 font-medium">{c.metric}</td>
                      <td className="p-3 text-muted-foreground">{c.hd}</td>
                      <td className="p-3 text-secondary font-semibold">{c.ssd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Erros que isso resolve */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Erros que o upgrade para SSD resolve
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Se você já passou por algum destes, o problema quase sempre é o HD original (mecânico)
              chegando ao fim de vida útil:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {ERROS_RESOLVIDOS.map((e) => (
                <li
                  key={e}
                  className="flex items-start gap-2 p-3 bg-muted/40 rounded-lg border text-sm"
                >
                  <AlertTriangle className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Passo a passo */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Como fazemos o upgrade — passo a passo
            </h2>
            <ol className="space-y-3">
              {PASSOS.map((p, i) => (
                <li
                  key={p}
                  className="flex items-start gap-3 p-4 bg-card border rounded-xl card-lift"
                >
                  <span className="w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm md:text-base">{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Preços */}
        <section className="py-12 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Preços do upgrade SSD
            </h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Mão de obra + opções de SSD com garantia de fábrica. Nunca trocamos peça sem sua
              aprovação por escrito.
            </p>
            <div className="bg-card rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left p-3">Item</th>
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
              <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
              <p className="text-foreground/80">
                <strong>Transparência total:</strong> você pode trazer o seu próprio SSD se preferir
                — só pagamos a mão de obra. Garantia da nossa instalação: 90 dias (CDC). Veja os{" "}
                <Link to="/termos-orcamento-pre-aprovado" className="underline font-medium">
                  Termos completos
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 bg-muted/30">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Perguntas frequentes — Troca de HD por SSD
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

        {/* CTA */}
        <section className="py-12 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Pronto para acelerar seu PS4, PS5 ou Xbox?
            </h2>
            <p className="text-secondary-foreground/80 mb-5 max-w-xl mx-auto">
              Diga o modelo do seu console que respondemos com o SSD ideal e o orçamento na hora.
            </p>
            <a href={wppUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="default" size="xl" className="cta-shine gap-2">
                <MessageCircle className="h-5 w-5" /> Pedir orçamento agora
              </Button>
            </a>
            <div className="mt-6">
              <Link
                to="/conserto-video-game"
                className="text-secondary-foreground/80 underline text-sm"
              >
                ← Voltar para Conserto de Videogame
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PriceWhatsAppCTA />

      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default TrocaHDSSDConsole;