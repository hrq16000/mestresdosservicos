import { useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Cpu, Check, X, Clock, Wrench, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import LocalServiceGallery from "@/components/LocalServiceGallery";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getUserLocation } from "@/lib/userLocation";
import { appendUtms } from "@/lib/utm";
import { trackWhatsApp } from "@/lib/track";
import { locationLine } from "@/lib/whatsappTemplates";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/reparo-placa-de-video";
const WPP = "5541997452053";

const TOC = [
  { id: "escopo", label: "Valor, prazo e escopo" },
  { id: "provas", label: "Provas reais de bancada" },
  { id: "garantia", label: "Garantia de 90 dias e limites" },
  { id: "monitor", label: "Quando o problema é do monitor" },
  { id: "agendamento", label: "Agendamento pelo WhatsApp" },
  { id: "faq", label: "Perguntas frequentes" },
];

const INCLUSO = [
  "Diagnóstico eletrônico em bancada com fonte de laboratório",
  "Medição de trilhas, capacitores, VRM e linhas de alimentação",
  "Limpeza técnica, retrabalho de solda e troca de componentes discretos",
  "Relatório do que foi encontrado e orçamento por escrito antes do reparo",
];

const NAO_INCLUSO = [
  "Componentes e peças (GPU, VRAM, controladores) — cobrados à parte",
  "Placas com dano físico severo, corrosão ou trilhas irrecuperáveis",
  "Equipamentos em garantia de fábrica ou com lacre do fabricante",
  "Ganho de desempenho, overclock ou recuperação de dados",
];

const CHECKLIST = [
  "Inspeção visual sob microscópio e registro fotográfico do estado de entrada",
  "Medição de consumo em curto e verificação das linhas de alimentação",
  "Teste de vídeo em bancada com saída HDMI e DisplayPort",
  "Stress test de no mínimo 60 minutos com monitoramento de temperatura",
  "Foto do teste final com o defeito descrito na ordem de serviço resolvido",
];

const RECUSA = [
  "Placa com corrosão severa, trilhas rompidas em multicamadas ou reparo anterior malfeito",
  "Custo de componente próximo ao valor de uma placa equivalente no mercado",
  "Equipamento sem identificação de modelo ou sem mídias (fotos/vídeo) do defeito",
  "Casos em que o teste inicial indica falha de painel/monitor e não de placa",
];

const GARANTIA_COBRE = [
  "Mão de obra executada sobre o defeito descrito na ordem de serviço",
  "Componente substituído durante o reparo aprovado",
  "Retorno do mesmo sintoma dentro dos 90 dias, sem custo de diagnóstico",
];

const GARANTIA_NAO_COBRE = [
  "Novos defeitos, quedas, líquidos e surtos elétricos",
  "Mau uso, overclock, montagem inadequada ou fonte de alimentação defeituosa",
  "Intervenção de terceiros ou remoção do lacre de serviço",
  "Desgaste natural de componentes não relacionados ao reparo",
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Quanto custa o reparo de placa em Curitiba?",
    a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. O valor é abatido quando o reparo é aprovado. Reparos eletrônicos em nível de componente têm valor mínimo pré-aprovado de R$ 299,99. Componentes são orçados à parte, sempre com autorização por escrito no WhatsApp.",
  },
  {
    q: "Como funciona o aceite e a recusa do orçamento?",
    a: "Após o diagnóstico enviamos o laudo e o valor por escrito. Você aprova ou recusa em até 24 horas úteis após a coleta, sem compromisso. Em caso de recusa é cobrada apenas a taxa mínima de diagnóstico de R$ 99,99.",
  },
  {
    q: "O que a garantia de 90 dias cobre?",
    a: "Cobre a mão de obra executada e o componente substituído, exclusivamente sobre o defeito descrito na ordem de serviço. Não cobre novos defeitos, quedas, líquidos, surtos elétricos, mau uso ou intervenção de terceiros.",
  },
  {
    q: "Minha placa de vídeo não dá imagem. É placa ou monitor?",
    a: "Testamos os dois caminhos. Se a placa gera vídeo em bancada com monitor de referência, o problema tende a ser do monitor — nesse caso o atendimento segue pela página de conserto de monitor. Se não há saída de vídeo em nenhum monitor, o reparo é eletrônico em nível de placa.",
  },
  {
    q: "Preciso enviar fotos e vídeo antes?",
    a: "Sim. Fotos do modelo, da etiqueta e um vídeo curto do defeito são obrigatórios para validar o escopo, garantir o valor informado e evitar deslocamento desnecessário.",
  },
];

const SINTOMAS = [
  "Não dá vídeo",
  "Artefatos na imagem",
  "Superaquecimento / desliga",
  "Não é reconhecida pelo sistema",
  "Coolers não giram",
  "Sinal de queima / cheiro",
];

const ReparoPlacaDeVideo = () => {
  const loc = getUserLocation();
  const [modelo, setModelo] = useState("");
  const [sintoma, setSintoma] = useState("");
  const [detalhes, setDetalhes] = useState("");

  const waHref = useMemo(() => {
    const linhas = [
      "Olá! Quero *reparo de placa* (vídeo/mãe/eletrônica).",
      modelo.trim() ? `*Modelo:* ${modelo.trim().slice(0, 80)}` : "",
      sintoma ? `*Sintoma:* ${sintoma}` : "",
      detalhes.trim() ? `*Detalhes:* ${detalhes.trim().slice(0, 200)}` : "",
      locationLine(loc?.city || "", loc?.neighborhood),
      "*Valor inicial:* diagnóstico de bancada R$ 99,99 (item simples) ou R$ 299,99 (aberto, com tentativa de reparo ou acima de R$ 300), abatido no reparo aprovado. Mínimo pré-aprovado de reparo: R$ 299,99.",
      "Vou enviar fotos do modelo/etiqueta e um vídeo curto do defeito agora.",
    ].filter(Boolean);
    return appendUtms(`https://wa.me/${WPP}?text=${encodeURIComponent(linhas.join("\n"))}`);
  }, [modelo, sintoma, detalhes, loc?.city, loc?.neighborhood]);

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
    name: "Reparo de placa (vídeo, mãe e eletrônica)",
    serviceType: "Reparo eletrônico em nível de componente",
    url: `${SITE}${PATH}`,
    areaServed: "Curitiba e Região Metropolitana",
    provider: {
      "@type": "LocalBusiness",
      name: "Mestre dos Serviços",
      telephone: "+5541997452053",
      areaServed: "Curitiba",
    },
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "99.99",
        priceCurrency: "BRL",
        valueAddedTaxIncluded: true,
        description:
          "Diagnóstico de bancada para item simples; R$ 299,99 quando aberto, com tentativa de reparo ou acima de R$ 300. Abatido no reparo aprovado. Reparo com mínimo pré-aprovado de R$ 299,99.",
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Reparo de Placa de Vídeo em Curitiba | Diagnóstico R$ 99,99</title>
        <meta
          name="description"
          content="Reparo de placa de vídeo, placa-mãe e eletrônica em Curitiba: sem vídeo, artefatos, superaquecimento. Diagnóstico a partir de R$ 99,99 e garantia de 90 dias."
        />
        <link rel="canonical" href={`${SITE}${PATH}`} />
        <meta property="og:title" content="Reparo de Placa de Vídeo em Curitiba" />
        <meta property="og:url" content={`${SITE}${PATH}`} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-hero py-10 md:py-14">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-14 h-14 mx-auto mb-3 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Cpu className="h-7 w-7 text-secondary" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
                  Reparo de Placa de Vídeo e Eletrônica em Curitiba
                </h1>
                <p className="text-primary-foreground/85 mb-5">
                  Placa sem vídeo, com artefatos, superaquecendo ou que não é reconhecida.
                  Diagnóstico técnico <strong>a partir de R$ 99,99</strong> (até 20 minutos), abatido
                  quando o reparo é aprovado.
                </p>
                <a
                  href="#agendamento"
                  className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground"
                >
                  <MessageCircle className="h-5 w-5" /> Agendar pelo WhatsApp
                </a>
                <TrustStrip tone="onDark" className="mt-5 text-left" />
              </div>
            </div>
          </section>

          <section className="py-6 bg-background">
            <div className="container max-w-4xl">
              <PageTableOfContents items={TOC} />
            </div>
          </section>

          <section id="escopo" className="scroll-mt-24 py-12 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Valor inicial, tempo estimado e escopo
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 mb-8">
                <div className="rounded-xl border border-border/60 bg-muted/40 p-4">
                  <p className="text-sm text-muted-foreground">Valor inicial</p>
                  <p className="font-display text-2xl font-bold">R$ 99,99</p>
                  <p className="text-sm text-muted-foreground">
                    Diagnóstico técnico, abatido no reparo aprovado. Reparo com mínimo pré-aprovado
                    de R$ 299,99. Componentes à parte.
                  </p>
                </div>
                <div className="rounded-xl border border-border/60 bg-muted/40 p-4">
                  <p className="text-sm text-muted-foreground">Tempo estimado</p>
                  <p className="font-display text-2xl font-bold inline-flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" /> até 24h
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Diagnóstico em bancada. Aceite ou recusa em até 24 horas úteis após a coleta.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border/60 p-4">
                  <h3 className="font-semibold mb-3">O que está incluso</h3>
                  <ul className="space-y-2 text-sm">
                    {INCLUSO.map((i) => (
                      <li key={i} className="flex gap-2">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 p-4">
                  <h3 className="font-semibold mb-3">O que não está incluso</h3>
                  <ul className="space-y-2 text-sm">
                    {NAO_INCLUSO.map((i) => (
                      <li key={i} className="flex gap-2">
                        <X className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 p-4 md:col-span-2">
                  <h3 className="font-semibold mb-3 inline-flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-primary" /> Observações
                  </h3>
                  <ul className="space-y-2 text-sm list-disc pl-5">
                    <li>
                      Em caso de desistência após a coleta, é cobrada apenas a taxa mínima de
                      diagnóstico de R$ 99,99.
                    </li>
                    <li>Orçamento sempre por escrito antes de qualquer execução.</li>
                    <li>Garantia de 90 dias sobre a mão de obra executada e a peça substituída.</li>
                  </ul>
                </div>
              </div>

              <MediaRequiredNotice step="orcamento" className="mt-6" />
            </div>
          </section>

          <div id="provas" className="scroll-mt-24">
            <LocalServiceGallery
              city="Curitiba"
              count={4}
              title="Provas reais de bancada em Curitiba"
              description="Registros próprios de atendimentos: bancada, medições e teste final. Sem imagens geradas por IA."
            />
          </div>

          <section className="py-8 bg-background">
            <div className="container max-w-4xl grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border/60 p-4">
                <h3 className="font-semibold mb-3">Checklist do teste final (registrado em foto)</h3>
                <ul className="space-y-2 text-sm">
                  {CHECKLIST.map((t) => (
                    <li key={t} className="flex gap-2">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border/60 p-4">
                <h3 className="font-semibold mb-3">O que podemos recusar (e informamos antes)</h3>
                <ul className="space-y-2 text-sm">
                  {RECUSA.map((t) => (
                    <li key={t} className="flex gap-2">
                      <X className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="garantia" className="scroll-mt-24 py-12 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Garantia de 90 dias: o que cobre e quando não se aplica
              </h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-3xl">
                A garantia é delimitada ao defeito descrito na ordem de serviço. Não é uma garantia
                universal sobre o equipamento inteiro.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border/60 bg-card p-4">
                  <h3 className="font-semibold mb-3">O que a garantia cobre</h3>
                  <ul className="space-y-2 text-sm">
                    {GARANTIA_COBRE.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 bg-card p-4">
                  <h3 className="font-semibold mb-3">Quando a garantia não se aplica</h3>
                  <ul className="space-y-2 text-sm">
                    {GARANTIA_NAO_COBRE.map((t) => (
                      <li key={t} className="flex gap-2">
                        <X className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="monitor" className="scroll-mt-24 py-12 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Quando o problema é do monitor, e não da placa
              </h2>
              <p className="text-muted-foreground text-sm mb-5 max-w-3xl">
                Se a placa gera vídeo normalmente em um monitor de referência, a falha tende a estar
                na tela: backlight, fonte interna ou placa lógica do monitor. Nesse caso o
                atendimento correto é outro — evitamos coleta e custo desnecessários.
              </p>
              <a
                href="/servicos/conserto-monitor"
                className="inline-flex items-center gap-2 rounded-xl border border-border/60 px-5 py-3 text-sm font-semibold hover:bg-muted"
              >
                Ver conserto de monitor →
              </a>
            </div>
          </section>

          <section id="agendamento" className="scroll-mt-24 py-12 bg-muted/30">
            <div className="container max-w-2xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Triagem rápida e agendamento pelo WhatsApp
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                Preencha os campos abaixo: a mensagem já sai pronta com o resumo do defeito.
              </p>
              <div className="space-y-4 rounded-xl border border-border/60 bg-card p-5">
                <div>
                  <Label htmlFor="modelo">Modelo da placa / equipamento</Label>
                  <Input
                    id="modelo"
                    value={modelo}
                    onChange={(e) => setModelo(e.target.value)}
                    placeholder="Ex.: RTX 3060 Ti Gigabyte / placa-mãe B450"
                  />
                </div>
                <div>
                  <Label htmlFor="sintoma">Sintoma principal</Label>
                  <div className="flex flex-wrap gap-2 mt-2" id="sintoma">
                    {SINTOMAS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSintoma(s)}
                        aria-pressed={sintoma === s}
                        className={`rounded-full border px-3 py-1.5 text-xs ${
                          sintoma === s
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border/60 hover:bg-muted"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label htmlFor="detalhes">Detalhes (opcional)</Label>
                  <Textarea
                    id="detalhes"
                    value={detalhes}
                    onChange={(e) => setDetalhes(e.target.value)}
                    placeholder="Quando começou, se houve queda/surto, o que já foi testado"
                  />
                </div>
                <MediaRequiredNotice step="orcamento" />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsApp({ label: "reparo_placa_form", surface: "reparo_placa_page" })}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground"
                >
                  <MessageCircle className="h-5 w-5" /> Enviar no WhatsApp
                </a>
              </div>
            </div>
          </section>

          <section id="faq" className="scroll-mt-24 py-12 bg-background">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Perguntas frequentes
              </h2>
              <div className="space-y-4">
                {FAQ.map((f) => (
                  <div key={f.q} className="rounded-xl border border-border/60 p-4">
                    <h3 className="font-semibold mb-2">{f.q}</h3>
                    <p className="text-sm text-muted-foreground">{f.a}</p>
                  </div>
                ))}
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

export default ReparoPlacaDeVideo;
