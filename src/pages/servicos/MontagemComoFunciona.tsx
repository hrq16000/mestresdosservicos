import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { ClipboardList, MessageCircle, PackageCheck, Wrench, Gauge, Truck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/servicos/montagem-de-pc/como-funciona";

const etapas = [
  {
    icon: MessageCircle,
    t: "1. Orçamento pelo mini-wizard",
    prazo: "Resposta em minutos no horário comercial",
    d: "Você informa uso pretendido, configuração desejada, origem das peças e cidade/bairro. A mensagem chega no WhatsApp já preenchida e com protocolo de pré-Ordem de Serviço em PDF.",
  },
  {
    icon: ClipboardList,
    t: "2. Conferência de compatibilidade",
    prazo: "Até 24 horas úteis",
    d: "Checamos placa-mãe, processador, memória, armazenamento, placa de vídeo, dimensionamento da fonte e espaço do gabinete. Se algo for incompatível, avisamos antes de qualquer compra ou montagem.",
  },
  {
    icon: PackageCheck,
    t: "3. Recebimento das peças",
    prazo: "Conforme sua entrega ou prazo do fornecedor",
    d: "Fotografamos o estado de cada item no recebimento e registramos dano visível, lacre rompido ou indício de reparo anterior na Ordem de Serviço, antes de instalar qualquer coisa.",
  },
  {
    icon: Wrench,
    t: "4. Montagem e configuração",
    prazo: "1 a 2 dias úteis para a maioria dos casos",
    d: "Montagem física, refrigeração e pasta térmica, organização de cabos e fluxo de ar, BIOS/UEFI (boot, XMP/EXPO, curvas de ventoinha), sistema operacional e drivers oficiais do fabricante.",
  },
  {
    icon: Gauge,
    t: "5. Testes documentados",
    prazo: "4 a 8 horas de bancada",
    d: "MemTest até a conclusão dos ciclos, temperatura de CPU e GPU sob carga, stress test de estabilidade e verificação S.M.A.R.T. do armazenamento. Tudo registrado no checklist de entrega.",
  },
  {
    icon: Truck,
    t: "6. Entrega com checklist assinado",
    prazo: "No mesmo dia da liberação",
    d: "Conferência de portas USB, áudio, rede e inicialização limpa na sua frente ou em vídeo, com o checklist final em PDF assinado por técnico e cliente.",
  },
];

const faqs = [
  {
    q: "Quanto tempo leva a montagem de um PC Gamer do zero?",
    a: "Com todas as peças em mãos, a montagem, a configuração e os testes levam de 1 a 2 dias úteis. O prazo total depende da chegada das peças quando a compra é feita por você.",
  },
  {
    q: "Preciso enviar fotos antes do atendimento?",
    a: "Sim. O envio de fotos e vídeos das peças ou do equipamento é obrigatório e universal para iniciar qualquer atendimento, orçamento ou agendamento.",
  },
  {
    q: "Vocês montam com peças que eu comprei?",
    a: "Sim, novas ou usadas, de qualquer loja ou marketplace. Conferimos a compatibilidade antes de montar e registramos o estado de cada peça no recebimento, conforme a política de peças do cliente.",
  },
  {
    q: "O que sai junto com o computador na entrega?",
    a: "O checklist final de entrega em PDF (BIOS/UEFI, drivers, MemTest, temperatura, estabilidade, armazenamento, cabeamento e conferência final) e a Ordem de Serviço com a garantia descrita.",
  },
  {
    q: "Vocês garantem FPS em um jogo específico?",
    a: "Não. Não prometemos FPS, pontuação em benchmark ou desempenho em software específico, e não executamos overclock. O que garantimos é o procedimento de montagem, configuração e testes.",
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
          name: "Montagem de PC e PC Gamer",
          item: "https://www.mestredosservicos.com.br/servicos/montagem-de-pc",
        },
        { "@type": "ListItem", position: 3, name: "Como funciona", item: CANONICAL },
      ],
    },
    {
      "@type": "HowTo",
      name: "Como funciona a montagem de PC Gamer em Curitiba",
      description:
        "Etapas do atendimento de montagem de computador e PC Gamer: orçamento, compatibilidade, recebimento de peças, montagem, testes e entrega com checklist.",
      totalTime: "P2D",
      estimatedCost: { "@type": "MonetaryAmount", currency: "BRL", value: "300" },
      step: etapas.map((e, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: e.t.replace(/^\d+\.\s*/, ""),
        text: e.d,
      })),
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

const MontagemComoFunciona = () => (
  <>
    <Helmet>
      <title>Como funciona a montagem de PC Gamer | Etapas e prazos</title>
      <meta
        name="description"
        content="Passo a passo do atendimento de montagem de PC Gamer e desktop em Curitiba: orçamento, compatibilidade, montagem, testes documentados e entrega com checklist e prazos."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Como funciona a montagem de PC Gamer | Etapas e prazos" />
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
              Como funciona a montagem de PC Gamer e desktop
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Seis etapas com prazo estimado em cada uma — do orçamento pelo WhatsApp até a entrega com checklist
              assinado. Curitiba e Região Metropolitana.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl space-y-4">
            {etapas.map(({ icon: Icon, t, d, prazo }) => (
              <div key={t} className="rounded-xl border bg-card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-secondary shrink-0" />
                  <h2 className="font-semibold">{t}</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{d}</p>
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary">
                  <Clock className="h-3.5 w-3.5" /> {prazo}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 bg-muted/40">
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
                <Link to="/servicos/montagem-de-pc">Montar meu orçamento em 1 minuto</Link>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Veja também:{" "}
                <Link to="/politica-pecas-do-cliente" className="underline">política de peças do cliente</Link> •{" "}
                <Link to="/guias/como-escolher-uma-workstation" className="underline">como escolher uma workstation</Link> •{" "}
                <Link to="/termos-eletronicos-e-informatica" className="underline">termos para eletrônicos e informática</Link> •{" "}
                <Link to="/tabela-de-precos" className="underline">tabela de preços</Link>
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

export default MontagemComoFunciona;