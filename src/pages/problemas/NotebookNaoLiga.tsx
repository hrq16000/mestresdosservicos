import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { PowerOff } from "lucide-react";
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
  "Nenhuma luz acende ao apertar o botão",
  "Luzes acendem, mas não há imagem na tela",
  "Liga e desliga rapidamente",
  "Emite sons, bipes ou ruído incomum",
  "Carregador ou conector aquecendo",
  "Ventoinha gira, mas o sistema não inicia",
  "Liga só com a fonte conectada",
  "Houve queda, líquido ou cheiro incomum",
];

const TOC = [
  { id: "nao-insistir", label: "Quando não insistir em ligar" },
  { id: "sinais", label: "Sinais" },
  { id: "nao-liga-ou-sem-imagem", label: "Não liga ou liga sem imagem" },
  { id: "energia", label: "Energia, fonte e bateria" },
  { id: "tela-preta", label: "Liga mas a tela fica preta" },
  { id: "placa-mae", label: "Placa-mãe e curto" },
  { id: "testes", label: "Verificações seguras" },
  { id: "dados", label: "Risco para os dados" },
  { id: "diagnostico", label: "Diagnóstico" },
  { id: "faq", label: "Perguntas frequentes" },
];

const FAQ = [
  {
    q: "Notebook que não liga é sempre problema de placa-mãe?",
    a: "Não. Fonte com defeito, bateria interna descarregada, conector de energia danificado ou memória mal encaixada produzem o mesmo sintoma. A origem só é confirmada após teste em bancada.",
  },
  {
    q: "O LED acende mas a tela fica preta — o notebook está ligando?",
    a: "Ele pode estar energizado sem concluir a inicialização, ou inicializar sem enviar imagem para a tela. São causas diferentes: uma envolve a placa e a memória, a outra envolve tela, cabo flat ou vídeo.",
  },
  {
    q: "Vale a pena tentar ligar várias vezes seguidas?",
    a: "Não recomendamos. Se houver curto, líquido ou componente aquecendo, cada nova tentativa pode ampliar o dano e encarecer o reparo.",
  },
  {
    q: "Consigo recuperar meus arquivos se o notebook não ligar?",
    a: "Na maioria dos casos o disco continua íntegro e os dados podem ser copiados durante a avaliação. Quando o disco também apresenta falha, o caso passa a ser tratado como tentativa técnica de recuperação, sem garantia de resultado.",
  },
  {
    q: "Como é feito o atendimento?",
    a: "O atendimento começa pelo WhatsApp com envio obrigatório de fotos e vídeos do equipamento e do sintoma. Após o diagnóstico, o valor é informado antes de qualquer execução.",
  },
];

const CANONICAL = "https://www.mestredosservicos.com.br/problemas/notebook-nao-liga";

const NotebookNaoLiga = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Problemas" },
      { "@type": "ListItem", position: 3, name: "Notebook não liga", item: CANONICAL },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Notebook não liga: sinais, causas possíveis e quando pedir suporte",
    url: CANONICAL,
    inLanguage: "pt-BR",
    description:
      "Notebook não liga ou liga e a tela fica preta? Veja os sinais, as causas possíveis de energia, tela e placa e quando acionar suporte técnico em Curitiba.",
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
        <title>Notebook não liga: sinais e causas possíveis | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Notebook não liga ou a tela fica preta? Veja sinais, causas de energia, bateria, tela e placa e quando pedir suporte técnico em Curitiba e região."
        />
        <link rel="canonical" href={CANONICAL} />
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
                    Notebook não liga
                  </li>
                </ol>
              </nav>

              <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-secondary/50 bg-secondary/10 px-3 py-1 text-xs font-semibold text-foreground mb-3">
                <PowerOff className="h-3.5 w-3.5 text-secondary" aria-hidden />
                Sintoma
              </p>
              <h1 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-3">
                Notebook não liga ou liga e a tela fica preta
              </h1>
              <p className="text-muted-foreground mb-5 max-w-[68ch]">
                "Não liga" descreve situações bem diferentes: sem qualquer reação, com LED aceso e tela
                preta, ou ligando e desligando sozinho. Cada variação aponta para um conjunto distinto
                de causas.
              </p>
              <WhatsAppCTAButton
                placement="hero"
                size="xl"
                label="Descrever o problema"
                defaultService="Notebook não liga"
                defaultCity="Curitiba"
                equipmentType="Notebook"
              />
              <TrustStrip className="mt-5" />
              <ProblemSignals signals={SIGNALS} className="mt-5" />
            </div>
          </section>

          <section className="py-8">
            <div className="container max-w-3xl space-y-8">
              <div id="nao-insistir" className="scroll-mt-24">
                <EditorialCallout variant="limites" title="Quando não insistir em ligar">
                  <p>
                    Quando há líquido, cheiro incomum, aquecimento extremo, estalos ou bateria
                    deformada, insistir em ligar pode ampliar o dano. Desconecte a energia quando for
                    seguro e solicite avaliação.
                  </p>
                </EditorialCallout>
              </div>

              <PageTableOfContents items={TOC} />

              <div id="sinais" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Sinais</h2>
                <p className="text-foreground/85 max-w-[68ch]">
                  Antes de qualquer conclusão, observe o que acontece ao pressionar o botão: LED,
                  ruído de ventoinha, vibração do disco ou nenhuma reação. Anote também se houve
                  queda, contato com líquido, oscilação de energia ou troca recente de fonte — esses
                  detalhes mudam o caminho do diagnóstico.
                </p>
              </div>

              <div id="nao-liga-ou-sem-imagem" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  Não liga ou liga sem imagem
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="font-semibold text-foreground mb-2">Não liga</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/85">
                      <li>Nenhuma reação ao botão.</li>
                      <li>Nenhuma luz acesa.</li>
                      <li>Nenhuma ventoinha girando.</li>
                      <li>Nenhum sinal aparente de energia.</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="font-semibold text-foreground mb-2">Liga sem imagem</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/85">
                      <li>Luzes ou LED de energia acesos.</li>
                      <li>Ventoinha audível.</li>
                      <li>Teclado com retroiluminação ou reação.</li>
                      <li>Sons ou bipes, mas tela escura.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-3 max-w-[68ch]">
                  Os dois sintomas podem ter causas diferentes. Tela, memória, placa, armazenamento
                  ou circuito de energia são possibilidades que só podem ser confirmadas em
                  avaliação técnica.
                </p>
              </div>

              <div id="energia" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  Energia, fonte e bateria
                </h2>
                <ul className="list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]">
                  <li>Fonte fora da especificação de tensão e corrente do modelo.</li>
                  <li>Cabo ou pino do carregador rompido internamente.</li>
                  <li>Conector de energia da placa com solda comprometida.</li>
                  <li>Bateria interna sem carga ou em fim de vida útil.</li>
                  <li>Carga residual travando a inicialização do equipamento.</li>
                </ul>
              </div>

              <div id="tela-preta" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  Liga mas a tela fica preta
                </h2>
                <p className="text-foreground/85 max-w-[68ch]">
                  Quando há LED, ventoinha ou som de inicialização e a imagem não aparece, o
                  equipamento está recebendo energia. Nesse cenário avaliamos memória, cabo flat,
                  tela, retroiluminação e saída de vídeo — conectar um monitor externo ajuda a separar
                  falha de tela de falha de placa.
                </p>
              </div>

              <div id="placa-mae" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Placa-mãe e curto</h2>
                <p className="text-foreground/85 max-w-[68ch] mb-3">
                  Oxidação por líquido, componente em curto ou trilha rompida após queda impedem a
                  sequência de partida. São casos de bancada, com medição ponto a ponto, e podem
                  depender de peças específicas do modelo.
                </p>
                <EditorialCallout variant="autorizar">
                  <p>
                    Peças e reparos em placa entram no atendimento apenas após o diagnóstico e a sua
                    autorização, com o valor informado antes da execução.
                  </p>
                </EditorialCallout>
              </div>

              <div id="testes" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  Verificações seguras
                </h2>
                <ul className="list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]">
                  <li>Conferir a tomada e testar outra conhecida como funcional.</li>
                  <li>Verificar a conexão do carregador nas duas pontas.</li>
                  <li>Observar os LEDs do notebook e do carregador.</li>
                  <li>Retirar periféricos externos, cartões e adaptadores.</li>
                  <li>Observar sons, bipes ou ruídos ao pressionar o botão.</li>
                  <li>Registrar o que aconteceu antes da falha (queda, líquido, oscilação).</li>
                  <li>
                    Testar somente outro carregador comprovadamente compatível, quando disponível e
                    seguro.
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3 max-w-[68ch]">
                  Não abra o equipamento, não remova a bateria interna e não utilize calor, secador,
                  congelamento ou fontes improvisadas. Essas tentativas costumam ampliar o dano.
                </p>
                <p className="text-sm text-muted-foreground mt-3">
                  Relacionado:{" "}
                  <Link to="/manutencao-notebook" className="underline text-secondary">
                    manutenção de notebook
                  </Link>{" "}
                  e{" "}
                  <Link to="/problemas/computador-lento" className="underline text-secondary">
                    computador lento
                  </Link>
                  .
                </p>
              </div>

              <div id="dados" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  Risco para os dados
                </h2>
                <p className="text-foreground/85 max-w-[68ch]">
                  Um notebook que não inicia pode ainda possuir arquivos recuperáveis, mas isso
                  depende do estado do armazenamento e não pode ser garantido sem avaliação. Ruídos
                  no disco, dispositivo não reconhecido ou desligamentos repetidos são sinais
                  relevantes: quando existem arquivos importantes, o caminho é a{" "}
                  <Link to="/recuperacao-dados" className="underline text-secondary">
                    recuperação de dados
                  </Link>
                  .
                </p>
              </div>

              <div id="diagnostico" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Diagnóstico</h2>
                <EditorialCallout variant="verificamos" className="mb-3">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Fonte, cabo e conector de energia sob carga.</li>
                    <li>Bateria e sequência de partida da placa.</li>
                    <li>Memória, vídeo e caminho de imagem até a tela.</li>
                    <li>Sinais de líquido, oxidação ou impacto.</li>
                  </ul>
                </EditorialCallout>
                <div className="mt-5">
                  <WhatsAppCTAButton
                    placement="mid"
                    label="Descrever o problema"
                    defaultService="Notebook não liga"
                    defaultCity="Curitiba"
                    equipmentType="Notebook"
                  />
                </div>
              </div>

              <QuickChecklistDownload slug="notebook-nao-liga" surface="artigo_notebook_nao_liga" />

              <div id="faq" className="scroll-mt-24">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-3">
                  Perguntas frequentes
                </h2>
                <dl className="space-y-4">
                  {FAQ.map((f) => (
                    <div key={f.q} className="rounded-xl border border-border bg-card p-4">
                      <dt className="font-semibold text-foreground mb-1">{f.q}</dt>
                      <dd className="text-sm text-foreground/85 leading-relaxed">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Serviço relacionado</h2>
                <p className="text-foreground/85 max-w-[68ch] mb-4">
                  Para notebooks que não ligam em Curitiba e região, o atendimento é feito pela{" "}
                  <Link to="/manutencao-notebook" className="underline text-secondary">
                    manutenção de notebook
                  </Link>
                  . Quando o objetivo principal é resgatar arquivos, o caminho é a{" "}
                  <Link to="/recuperacao-dados" className="underline text-secondary">
                    recuperação de dados
                  </Link>
                  .
                </p>
                <WhatsAppCTAButton
                  placement="final"
                  label="Descrever o problema"
                  defaultService="Notebook não liga"
                  defaultCity="Curitiba"
                  equipmentType="Notebook"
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

export default NotebookNaoLiga;
