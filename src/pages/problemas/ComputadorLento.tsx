import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Gauge } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickChecklistDownload from "@/components/QuickChecklistDownload";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import ProblemSignals from "@/components/ProblemSignals";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";
import TrustStrip from "@/components/TrustStrip";

const SIGNALS = [
  "Demora para iniciar o sistema",
  "Programas travando ao abrir",
  "Congelamentos durante o uso",
  "Uso de disco constantemente alto",
  "Aquecimento e ventoinha acelerada",
  "Mensagens ou erros recorrentes",
  "Falta de espaço em disco",
];

const TOC = [
  { id: "sinais", label: "Sinais" },
  { id: "causas-software", label: "Causas de software" },
  { id: "causas-hardware", label: "Causas de hardware" },
  { id: "disco-memoria", label: "HD, SSD e memória" },
  { id: "aquecimento", label: "Aquecimento" },
  { id: "virus", label: "Vírus e programas indesejados" },
  { id: "diagnostico", label: "Diagnóstico" },
  { id: "faq", label: "Perguntas frequentes" },
];

const FAQ = [
  {
    q: "Computador lento é sempre falta de memória RAM?",
    a: "Não. Lentidão pode vir de disco mecânico saturado, excesso de programas em segundo plano, aquecimento, sistema desatualizado ou infecção. A causa só é confirmada após diagnóstico técnico.",
  },
  {
    q: "Trocar o HD por SSD resolve a lentidão?",
    a: "Em boa parte dos casos de demora para iniciar e abrir programas, a troca por SSD melhora a resposta do sistema. Ainda assim, avaliamos o equipamento antes de indicar a substituição.",
  },
  {
    q: "Posso continuar usando o computador lento?",
    a: "Se houver desligamentos repentinos, ruídos no disco, cheiro de queimado ou aquecimento excessivo, pare de usar e procure avaliação técnica para evitar perda de dados.",
  },
  {
    q: "Como é feito o atendimento?",
    a: "O atendimento começa pelo WhatsApp com o envio obrigatório de fotos e vídeos do equipamento e do sintoma. Depois do diagnóstico, o valor é informado antes de qualquer execução.",
  },
];

const ComputadorLento = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Problemas" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Computador lento",
        item: "https://www.mestredosservicos.com.br/problemas/computador-lento",
      },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Computador lento: sinais, causas possíveis e quando pedir suporte",
    url: "https://www.mestredosservicos.com.br/problemas/computador-lento",
    inLanguage: "pt-BR",
    description:
      "Entenda os sinais de um computador lento, causas possíveis de software e hardware e quando acionar suporte técnico em Curitiba.",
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

  return (
    <>
      <Helmet>
        <title>Computador lento: sinais e causas possíveis | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Computador lento ou travando? Veja os sinais, causas possíveis de software e hardware e quando pedir suporte técnico em Curitiba e região."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/problemas/computador-lento" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="border-b border-border bg-muted/30 py-6 md:py-10">
            <div className="container max-w-3xl">
              <nav aria-label="Trilha de navegação" className="mb-4 text-xs text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-1">
                  <li>
                    <Link to="/" className="hover:underline">
                      Início
                    </Link>
                  </li>
                  <li aria-hidden>›</li>
                  <li>Problemas</li>
                  <li aria-hidden>›</li>
                  <li aria-current="page" className="text-foreground font-medium">
                    Computador lento
                  </li>
                </ol>
              </nav>

              <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-secondary/50 bg-secondary/10 px-3 py-1 text-xs font-semibold text-foreground mb-3">
                <Gauge className="h-3.5 w-3.5 text-secondary" aria-hidden />
                Sintoma
              </p>
              <h1 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-3">
                Computador lento ou travando
              </h1>
              <p className="text-muted-foreground mb-5 max-w-[68ch]">
                Lentidão costuma ter mais de uma causa ao mesmo tempo — software, disco, memória ou
                aquecimento. Abaixo estão os sinais mais comuns e o que costuma estar por trás deles.
              </p>
              <WhatsAppCTAButton
                placement="hero"
                size="xl"
                label="Descrever o problema"
                defaultService="Computador lento"
                defaultCity="Curitiba"
                equipmentType="Computador"
              />
              <ProblemSignals signals={SIGNALS} className="mt-6" />
            </div>
          </section>

          <section className="py-8">
            <div className="container max-w-3xl space-y-8">
              <PageTableOfContents items={TOC} />

              <div id="sinais" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Sinais</h2>
                <p className="text-foreground/85 max-w-[68ch]">
                  Quanto mais sinais aparecem juntos, maior a chance de haver uma causa física
                  envolvida — e não apenas excesso de programas. Registre quando a lentidão aparece:
                  ao ligar, ao abrir arquivos grandes ou depois de algum tempo de uso.
                </p>
              </div>

              <div id="causas-software" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Causas de software</h2>
                <ul className="list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]">
                  <li>Muitos programas iniciando junto com o sistema.</li>
                  <li>Sistema operacional desatualizado ou com atualização interrompida.</li>
                  <li>Disco sem espaço livre suficiente para arquivos temporários.</li>
                  <li>Vários antivírus ou utilitários concorrendo entre si.</li>
                  <li>Perfil de usuário corrompido após desligamentos forçados.</li>
                </ul>
              </div>

              <div id="causas-hardware" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Causas de hardware</h2>
                <ul className="list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]">
                  <li>Disco mecânico com setores em degradação.</li>
                  <li>Memória insuficiente para o uso atual do equipamento.</li>
                  <li>Sistema de refrigeração obstruído provocando redução de desempenho.</li>
                  <li>Fonte ou bateria com entrega de energia instável.</li>
                </ul>
              </div>

              <div id="disco-memoria" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">HD, SSD e memória</h2>
                <p className="text-foreground/85 max-w-[68ch] mb-3">
                  Discos mecânicos antigos e memória no limite são as combinações mais frequentes em
                  máquinas lentas. A avaliação verifica saúde do disco e uso real de memória antes de
                  indicar qualquer substituição.
                </p>
                <EditorialCallout variant="autorizar">
                  <p>
                    Peças e upgrades só entram no atendimento depois do diagnóstico e da sua
                    autorização, com o valor informado antes da execução.
                  </p>
                </EditorialCallout>
              </div>

              <div id="aquecimento" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Aquecimento</h2>
                <p className="text-foreground/85 max-w-[68ch]">
                  Poeira acumulada e pasta térmica ressecada fazem o equipamento reduzir desempenho
                  para se proteger. Nesses casos a lentidão aumenta conforme o tempo de uso e melhora
                  após o desligamento.
                </p>
              </div>

              <div id="virus" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  Vírus e programas indesejados
                </h2>
                <p className="text-foreground/85 max-w-[68ch] mb-3">
                  Extensões de navegador, mineradores e programas instalados junto com downloads
                  consomem processamento em segundo plano.
                </p>
                <p className="text-sm text-muted-foreground">
                  Relacionado:{" "}
                  <Link to="/limpeza-virus" className="underline text-secondary">
                    limpeza de vírus
                  </Link>{" "}
                  e{" "}
                  <Link to="/suporte-tecnico" className="underline text-secondary">
                    suporte técnico
                  </Link>
                  .
                </p>
              </div>

              <div id="diagnostico" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Diagnóstico</h2>
                <EditorialCallout variant="verificamos" className="mb-3">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Saúde do disco e espaço livre.</li>
                    <li>Uso de memória e programas em segundo plano.</li>
                    <li>Temperatura e estado da refrigeração.</li>
                    <li>Integridade do sistema operacional.</li>
                  </ul>
                </EditorialCallout>
                <EditorialCallout variant="limites">
                  <p>
                    Falhas em placa-mãe, disco em degradação avançada ou perda de dados dependem de
                    avaliação em bancada e podem exigir peças específicas.
                  </p>
                </EditorialCallout>
                <div className="mt-5">
                  <WhatsAppCTAButton
                    placement="mid"
                    label="Descrever o problema"
                    defaultService="Computador lento"
                    defaultCity="Curitiba"
                    equipmentType="Computador"
                  />
                </div>
              </div>

              <QuickChecklistDownload slug="computador-lento" surface="artigo_computador_lento" />

              <div id="faq" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-3">Perguntas frequentes</h2>
                <dl className="space-y-4">
                  {FAQ.map((f) => (
                    <div key={f.q} className="rounded-xl border border-border bg-card p-4">
                      <dt className="font-semibold text-foreground mb-1">{f.q}</dt>
                      <dd className="text-sm text-foreground/85 leading-relaxed">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <TrustStrip />

              <div>
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Serviço relacionado</h2>
                <p className="text-foreground/85 max-w-[68ch] mb-4">
                  Para computadores e notebooks lentos em Curitiba e região, o atendimento é feito
                  pela{" "}
                  <Link to="/manutencao-notebook" className="underline text-secondary">
                    manutenção de notebook
                  </Link>{" "}
                  ou pelo{" "}
                  <Link to="/suporte-tecnico" className="underline text-secondary">
                    suporte técnico
                  </Link>
                  .
                </p>
                <WhatsAppCTAButton
                  placement="final"
                  label="Descrever o problema"
                  defaultService="Computador lento"
                  defaultCity="Curitiba"
                  equipmentType="Computador"
                />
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

export default ComputadorLento;