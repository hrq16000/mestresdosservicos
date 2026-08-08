import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Check, Clock, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FacilitiesNav from "@/components/FacilitiesNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceSection from "@/components/PriceSection";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Card, CardContent } from "@/components/ui/card";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import QuickPriceEstimator from "@/components/QuickPriceEstimator";

const TOC = [
  { id: "estimativa-rapida", label: "Estimativa rápida em 3 perguntas" },
  { id: "modalidades", label: "Modalidades e valores" },
  { id: "condicoes", label: "Condições e políticas" },
  { id: "tabela-servicos", label: "Preços por serviço" },
];

const tiers = [
  {
    name: "Serviço Rápido",
    price: "R$ 99,99",
    window: "até 30 minutos",
    desc: "Ideal para pequenos reparos, ajustes e instalações simples já com diagnóstico inicial incluso.",
    features: [
      "Diagnóstico inicial incluso",
      "Profissional qualificado",
      "Ferramentas básicas inclusas",
      "Garantia no serviço executado",
    ],
  },
  {
    name: "Serviço Estendido",
    price: "Sob orçamento",
    window: "acima de 30 minutos",
    desc: "Para serviços mais demorados, projetos ou reparos técnicos. Orçamento transparente antes de iniciar.",
    features: [
      "Orçamento detalhado por escrito",
      "Aprovação prévia obrigatória",
      "Materiais cotados separadamente",
      "Garantia conforme escopo",
    ],
    highlight: true,
  },
  {
    name: "Assistência Premium",
    price: "Sob diagnóstico",
    window: "Apple, GPU e placas",
    desc: "Reparos avançados em eletrônicos como MacBook, iPhone, GPU e placas-mãe com técnicos especializados.",
    features: [
      "Diagnóstico técnico avançado",
      "Microsoldagem quando necessário",
      "Peças com procedência",
      "Garantia em peça e mão de obra",
    ],
  },
];

const Precos = () => {
  return (
    <>
      <Helmet>
        <title>Tabela de Preços a partir de R$ 99,99 | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Tabela de preços de serviços em Curitiba e região: a partir de R$ 99,99 para janelas de até 30 minutos. Orçamento transparente pelo WhatsApp."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/precos" />
        <meta property="og:title" content="Tabela de Preços | Mestre dos Serviços" />
        <meta
          property="og:description"
          content="Serviços a partir de R$ 99,99 com até 30 minutos. Orçamento sem compromisso pelo WhatsApp."
        />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/precos" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="container py-10 md:py-16">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-sm font-semibold text-primary mb-4">
                <Clock className="h-4 w-4" /> Atendimento rápido em Curitiba e região
              </span>
              <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
                Tabela de preços a partir de <span className="text-primary">R$ 99,99</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Janelas de até 30 minutos para pequenos reparos. Para serviços maiores,
                orçamento sob medida com aprovação prévia. Tudo em conformidade com o CDC.
              </p>
              <div className="mt-6 flex justify-center">
                <WhatsAppCTAButton
                  placement="hero"
                  size="xl"
                  label="Descrever meu atendimento"
                  defaultService="orcamento-precos"
                  equipmentType="geral"
                />
              </div>
            </div>

            <div className="max-w-3xl mx-auto mt-8 space-y-4">
              <TrustStrip />
              <PageTableOfContents items={TOC} />
              <QuickPriceEstimator />
            </div>

            <h2 id="modalidades" className="sr-only scroll-mt-24">
              Modalidades e valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
              {tiers.map((t) => (
                <Card
                  key={t.name}
                  className={
                    t.highlight
                      ? "border-primary shadow-lg ring-1 ring-primary/30"
                      : ""
                  }
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <h3 className="font-display text-xl font-bold mb-1">{t.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{t.window}</p>
                    <p className="font-display text-3xl font-bold text-primary mb-3">
                      {t.price}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">{t.desc}</p>
                    <ul className="space-y-2 mb-6">
                      {t.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <WhatsAppCTAButton
                        defaultService="orcamento-precos"
                        equipmentType="geral"
                        placement="mid"
                        variant={t.highlight ? "whatsapp" : "outline"}
                        label="Pedir orçamento"
                        className="w-full gap-2"
                        fullWidth
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div id="condicoes" className="scroll-mt-24 mt-10 max-w-3xl mx-auto bg-muted/40 rounded-lg p-5 text-sm text-muted-foreground space-y-2">
              <h2 className="font-display text-lg font-bold text-foreground">
                Condições e políticas
              </h2>
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>
                  Todos os atendimentos seguem o{" "}
                  <Link to="/termos-orcamento-pre-aprovado" className="underline">
                    orçamento pré-aprovado
                  </Link>{" "}
                  e o Código de Defesa do Consumidor.
                </span>
              </p>
              <p>
                * Taxa de deslocamento pode variar conforme a região. Materiais e peças
                não estão inclusos no valor mínimo. Coleta e entrega para TV, som e
                placas pode ser cotada separadamente.
              </p>
            </div>
          </section>

          <div id="tabela-servicos" className="scroll-mt-24">
            <PriceSection />
          </div>
        </main>
        <FacilitiesNav currentPath="/precos" />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Precos;