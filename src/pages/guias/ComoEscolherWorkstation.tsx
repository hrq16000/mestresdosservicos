import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Cpu, MemoryStick, HardDrive, MonitorCog, Zap, ShieldCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/guias/como-escolher-uma-workstation";

const criterios = [
  {
    icon: Cpu,
    t: "Processador: núcleos ou frequência?",
    d: "Renderização, compilação e simulação aproveitam muitos núcleos. CAD 2D, ERP, planilhas pesadas e a maioria dos softwares de escritório dependem mais de frequência por núcleo. Escolher errado aqui é o desperdício mais caro de uma workstation.",
  },
  {
    icon: MemoryStick,
    t: "Memória: quanto e de que tipo",
    d: "16 GB para escritório exigente, 32 GB para CAD, edição e virtualização leve, 64 GB ou mais para renderização e grandes bases. Se o software indicar memória ECC, a escolha passa a definir também a placa-mãe e o processador.",
  },
  {
    icon: HardDrive,
    t: "Armazenamento em camadas",
    d: "SSD NVMe para sistema e projetos ativos, disco secundário maior para acervo e uma terceira cópia fora da máquina. Workstation rápida sem cópia de segurança continua sendo um ponto único de falha.",
  },
  {
    icon: MonitorCog,
    t: "Placa de vídeo conforme o software",
    d: "Verifique a lista de hardware certificado do fabricante do seu software antes de comprar. Alguns aplicativos profissionais só têm suporte oficial com placas de linha profissional; outros funcionam bem com placas de consumo.",
  },
  {
    icon: Zap,
    t: "Fonte, refrigeração e nobreak",
    d: "Fonte dimensionada com folga e boa certificação, refrigeração compatível com carga contínua e nobreak para a máquina e o monitor. Máquina de trabalho que reinicia em queda de energia perde horas de projeto.",
  },
  {
    icon: ShieldCheck,
    t: "Garantia, suporte e continuidade",
    d: "Registre o prazo de garantia de cada peça e mantenha as notas. Na montagem, a garantia da peça é do fabricante ou do vendedor; nossa garantia cobre a mão de obra de montagem, configuração e testes.",
  },
];

const checklist = [
  "Lista dos softwares que a máquina vai rodar, com a versão de cada um",
  "Requisitos oficiais recomendados (não os mínimos) de cada software",
  "Tamanho típico dos projetos e quantos ficam abertos ao mesmo tempo",
  "Número de monitores e resoluções que serão usados",
  "Necessidade de memória ECC ou de placa certificada pelo fabricante",
  "Espaço físico, ruído aceitável e tomadas disponíveis na mesa",
  "Plano de backup dos projetos e onde ficará a segunda cópia",
  "Orçamento separado entre máquina, monitor e nobreak",
];

const limites = [
  "Não prometemos FPS, pontuação de benchmark ou tempo de render em software específico",
  "Não fazemos overclock nem alteração de tensões fora do padrão do fabricante",
  "Não instalamos software sem licença válida do cliente",
  "Não damos suporte de uso ou treinamento do software profissional em si",
  "Não recuperamos dados de mídia com dano físico",
];

const faqs = [
  {
    q: "Qual a diferença entre uma workstation e um PC gamer?",
    a: "O PC gamer prioriza desempenho gráfico em jogos. A workstation prioriza estabilidade em carga contínua, memória em volume, armazenamento confiável e compatibilidade certificada com o software profissional usado pela empresa.",
  },
  {
    q: "Preciso mesmo de placa de vídeo profissional?",
    a: "Depende do software. Consulte a lista de hardware certificado do fabricante: alguns aplicativos só oferecem suporte oficial com placas profissionais, enquanto outros rodam bem com placas de consumo e economizam boa parte do orçamento.",
  },
  {
    q: "Vocês montam workstation com peças que a empresa já comprou?",
    a: "Sim. Conferimos compatibilidade antes de montar e registramos o estado de cada peça no recebimento, conforme a política de peças do cliente. O envio de fotos e vídeos das peças é obrigatório para iniciar o atendimento.",
  },
  {
    q: "Qual é o prazo de montagem e entrega?",
    a: "Com todas as peças em mãos, de 1 a 2 dias úteis para montagem, configuração e testes documentados, mais o tempo de bancada dos testes de estabilidade e memória.",
  },
  {
    q: "A empresa recebe algum documento na entrega?",
    a: "Sim. Checklist final em PDF com BIOS/UEFI, drivers, MemTest, temperaturas, teste de estabilidade e verificação do armazenamento, além da Ordem de Serviço com a garantia descrita.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Montagem de PC e workstation",
          item: "https://www.mestredosservicos.com.br/servicos/montagem-de-pc",
        },
        { "@type": "ListItem", position: 3, name: "Como escolher uma workstation", item: CANONICAL },
      ],
    },
    {
      "@type": "Article",
      headline: "Como escolher uma workstation para empresas",
      description:
        "Checklist de requisitos para escolher uma workstation: processador, memória, armazenamento, placa certificada, energia, garantia e limites operacionais.",
      mainEntityOfPage: CANONICAL,
      author: { "@type": "Organization", name: "Mestre dos Serviços" },
      publisher: { "@type": "Organization", name: "Mestre dos Serviços" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const ComoEscolherWorkstation = () => (
  <>
    <Helmet>
      <title>Como escolher uma workstation | Checklist para empresas</title>
      <meta
        name="description"
        content="Como escolher uma workstation para CAD, edição, renderização e escritórios exigentes: processador, memória, SSD, placa certificada, nobreak, garantia e limites operacionais."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Como escolher uma workstation | Checklist para empresas" />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:type" content="article" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>

    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-14">
          <div className="container max-w-4xl text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Como escolher uma workstation
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Critérios técnicos, checklist de requisitos e limites operacionais para empresas que precisam de uma
              máquina de trabalho estável — não de um PC gamer com outro nome.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl space-y-4">
            {criterios.map(({ icon: Icon, t, d }) => (
              <article key={t} className="rounded-xl border bg-card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-secondary shrink-0" />
                  <h2 className="font-semibold">{t}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-12 bg-muted/40">
          <div className="container max-w-4xl grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold mb-3">Checklist de requisitos</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {checklist.map((c) => (
                  <li key={c} className="rounded-lg border bg-card p-3">{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold mb-3 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-secondary" /> Limites operacionais
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {limites.map((l) => (
                  <li key={l} className="rounded-lg border bg-card p-3">{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Perguntas frequentes</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border bg-card p-5">
                  <h3 className="font-semibold mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild size="lg">
                <Link to="/servicos/montagem-de-pc">Orçar minha workstation</Link>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Veja também:{" "}
                <Link to="/servicos/montagem-de-pc/como-funciona" className="underline">como funciona a montagem</Link> •{" "}
                <Link to="/politica-pecas-do-cliente" className="underline">política de peças do cliente</Link> •{" "}
                <Link to="/guias/organizacao-de-ti-para-pequenos-escritorios" className="underline">organização de TI para escritórios</Link> •{" "}
                <Link to="/assistencia-tecnica-empresas-curitiba" className="underline">assistência técnica para empresas</Link> •{" "}
                <Link to="/upgrade-hardware" className="underline">upgrade de SSD e memória</Link> •{" "}
                <Link to="/backup-dados" className="underline">backup dos projetos</Link>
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

export default ComoEscolherWorkstation;