import { useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Monitor, Check, X, Clock, Wrench, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import LocalServiceGallery from "@/components/LocalServiceGallery";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getUserLocation } from "@/lib/userLocation";
import { appendUtms } from "@/lib/utm";
import { trackWhatsApp } from "@/lib/track";
import { locationLine } from "@/lib/whatsappTemplates";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/servicos/conserto-monitor";
const WPP = "5541997452053";

const TOC = [
  { id: "escopo", label: "Valor, prazo e escopo" },
  { id: "gamer", label: "Monitor gamer: o que é possível" },
  { id: "provas", label: "Provas reais de atendimento" },
  { id: "garantia", label: "Garantia de 90 dias e limites" },
  { id: "placa", label: "Quando a falha é de placa" },
  { id: "agendamento", label: "Agendamento pelo WhatsApp" },
  { id: "faq", label: "Perguntas frequentes" },
];

const INCLUSO = [
  "Diagnóstico técnico com testes de imagem, backlight e sinal",
  "Limpeza interna e reaperto de conectores",
  "Teste com fonte e cabo alternativos (HDMI/DisplayPort)",
  "Relatório do que foi encontrado e orçamento antes do reparo",
];

const NAO_INCLUSO = [
  "Peças (fonte, placa lógica, backlight, painel) — cobradas à parte",
  "Troca de painel/tela trincada (orçamento personalizado)",
  "Monitores em garantia de fábrica ou com lacre do fabricante",
  "Recuperação de dados de equipamentos conectados",
];

const ACRESCIMOS = [
  "Atendimento fora de Curitiba: deslocamento conforme distância",
  "Urgência fora do horário comercial e finais de semana",
  "Monitores acima de 32\" ou fixados em suporte alto (necessita apoio)",
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Quanto custa o conserto de monitor em Curitiba?",
    a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. O valor é abatido quando o reparo é aprovado. Peças são orçadas à parte e só compramos após sua autorização por escrito no WhatsApp.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "O diagnóstico de bancada sai em até 24h após a coleta. Reparos simples (fonte, capacitores, conectores) costumam ficar prontos em 1 a 3 dias úteis, dependendo da disponibilidade da peça.",
  },
  {
    q: "Meu monitor liga mas não mostra imagem. Tem conserto?",
    a: "Na maioria dos casos sim. Monitor que acende o LED e não mostra imagem normalmente é falha de backlight, fonte ou placa lógica. Enviando uma foto da tela ligada no escuro conseguimos pré-diagnosticar antes da visita.",
  },
  {
    q: "Vocês trocam a tela trincada do monitor?",
    a: "Painel trincado exige orçamento personalizado, porque o valor do painel costuma se aproximar do preço de um monitor novo. Informamos o custo real e você decide sem compromisso.",
  },
  {
    q: "Precisa mesmo enviar fotos ou vídeo antes?",
    a: "Sim. Fotos do modelo, da etiqueta traseira e um vídeo curto do defeito são obrigatórios para validar o escopo, garantir o preço informado e evitar deslocamento desnecessário.",
  },
  {
    q: "Quando é necessária visita técnica ou orçamento personalizado?",
    a: "Quando há suspeita de painel danificado, monitores profissionais/curvos acima de 32\", instalações em bancada empresarial ou parque com vários equipamentos. Nesses casos agendamos inspeção e o orçamento sai por escrito antes de qualquer execução.",
  },
  {
    q: "Conserto de monitor gamer mantém a taxa de atualização e o HDR originais?",
    a: "Não prometemos manter ou recuperar Hz, HDR, sincronização adaptativa ou fidelidade de cor. Esses recursos dependem do painel e do firmware do fabricante. Reparamos falhas elétricas e eletrônicas (fonte, backlight, conectores, placa lógica) e informamos por escrito o que não é recuperável.",
  },
  {
    q: "Quando o problema é resolvido em nível de placa?",
    a: "Quando a falha está na placa lógica, na fonte interna ou no controlador de imagem (curto, capacitor estufado, trilha rompida, componente queimado). Nesses casos o serviço segue como reparo eletrônico em nível de componente — veja a página de conserto de placa.",
  },
  {
    q: "O que a garantia de 90 dias cobre no conserto de monitor?",
    a: "Cobre a mão de obra executada e a peça substituída, exclusivamente sobre o defeito descrito na ordem de serviço. Não cobre novos defeitos, mau uso, queda, líquidos, surtos elétricos, painel trincado, intervenção de terceiros ou remoção do lacre de serviço.",
  },
];

const SINTOMAS = [
  "Não liga",
  "Liga mas sem imagem",
  "Imagem piscando / tremendo",
  "Manchas ou linhas na tela",
  "Tela trincada",
  "Sem sinal / conector",
];

const ConsertoMonitor = () => {
  const loc = getUserLocation();
  const [modelo, setModelo] = useState("");
  const [sintoma, setSintoma] = useState<string>("");
  const [mostraImagem, setMostraImagem] = useState<"sim" | "nao" | "">("");
  const [detalhes, setDetalhes] = useState("");

  const waHref = useMemo(() => {
    const linhas = [
      "Olá! Quero *conserto de monitor*.",
      modelo.trim() ? `*Modelo:* ${modelo.trim().slice(0, 80)}` : "",
      sintoma ? `*Sintoma:* ${sintoma}` : "",
      mostraImagem ? `*Mostra imagem?* ${mostraImagem === "sim" ? "Sim" : "Não"}` : "",
      detalhes.trim() ? `*Detalhes:* ${detalhes.trim().slice(0, 200)}` : "",
      locationLine(loc?.city || "", loc?.neighborhood),
      "*Valor inicial:* diagnóstico de bancada R$ 99,99 (item simples) ou R$ 299,99 (aberto, com tentativa de reparo ou acima de R$ 300), abatido no reparo aprovado.",
      "Vou enviar fotos do modelo/etiqueta e um vídeo curto do defeito agora.",
    ].filter(Boolean);
    return appendUtms(`https://wa.me/${WPP}?text=${encodeURIComponent(linhas.join("\n"))}`);
  }, [modelo, sintoma, mostraImagem, detalhes, loc?.city, loc?.neighborhood]);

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
    name: "Conserto de monitor",
    serviceType: "Conserto e manutenção de monitores",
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
        description: "Diagnóstico de bancada para item simples; R$ 299,99 quando aberto, com tentativa de reparo ou acima de R$ 300. Abatido no reparo aprovado.",
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Conserto de Monitor em Curitiba | Diagnóstico R$ 99,99</title>
        <meta
          name="description"
          content="Conserto de monitor em Curitiba e região: monitor que não liga, sem imagem, piscando ou com manchas. Diagnóstico a partir de R$ 99,99, abatido no reparo aprovado."
        />
        <link rel="canonical" href={`${SITE}${PATH}`} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-hero py-12 md:py-16">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Monitor className="h-8 w-8 text-secondary" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
                  Conserto de Monitor em Curitiba e Região
                </h1>
                <p className="text-primary-foreground/85 mb-6">
                  Monitor que não liga, liga sem imagem, pisca ou apresenta manchas. Diagnóstico
                  técnico <strong>a partir de R$ 99,99</strong> (até 20 minutos), abatido quando o
                  reparo é aprovado.
                </p>
                <a
                  href="#agendamento"
                  className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground"
                >
                  <MessageCircle className="h-5 w-5" /> Agendar pelo WhatsApp
                </a>
                <TrustStrip tone="onDark" className="mt-6 text-left" />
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
                    Diagnóstico técnico, abatido no reparo aprovado. Peças à parte.
                  </p>
                </div>
                <div className="rounded-xl border border-border/60 bg-muted/40 p-4">
                  <p className="text-sm text-muted-foreground">Tempo estimado</p>
                  <p className="font-display text-2xl font-bold inline-flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" /> até 24h
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Diagnóstico em bancada após a coleta. Reparo em 1 a 3 dias úteis conforme a peça.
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
                    <Wrench className="h-4 w-4 text-primary" /> Acréscimos e observações
                  </h3>
                  <ul className="space-y-2 text-sm list-disc pl-5">
                    {ACRESCIMOS.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                    <li>
                      Painel trincado, monitores profissionais e parques com vários equipamentos
                      seguem para <strong>visita técnica / orçamento personalizado</strong>, com
                      valor por escrito antes de qualquer execução.
                    </li>
                    <li>Garantia de 90 dias sobre a mão de obra executada.</li>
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
              title="Provas reais de atendimento em Curitiba"
              description="Registros próprios de atendimentos: bancada, testes e instalação. Sem imagens geradas por IA."
            />
          </div>

          <section className="py-8 bg-background">
            <div className="container max-w-4xl grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border/60 p-4">
                <h3 className="font-semibold mb-3">Checklist do teste final (registrado em foto)</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    "Ligamento e retenção de imagem por, no mínimo, 60 minutos em bancada",
                    "Teste de tela cheia em branco, preto e cores sólidas para pixels e manchas",
                    "Teste de backlight em ambiente escuro (uniformidade e vazamento)",
                    "Teste de entrada HDMI e DisplayPort com cabo e fonte alternativos",
                    "Medição da fonte interna e conferência de aquecimento após o reparo",
                  ].map((t) => (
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
                  {[
                    "Painel trincado, com infiltração ou manchas físicas irreversíveis",
                    "Equipamento com oxidação severa ou reparo anterior malfeito",
                    "Monitores em garantia de fábrica ou com lacre do fabricante",
                    "Casos em que o custo da peça se aproxima do valor de um aparelho novo",
                  ].map((t) => (
                    <li key={t} className="flex gap-2">
                      <X className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="gamer" className="scroll-mt-24 py-12 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Monitor gamer: o que é possível e o que não prometemos
              </h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-3xl">
                Atendemos monitores gamer (144 Hz, 165 Hz, curvos, ultrawide) com o mesmo processo de
                bancada. O reparo é elétrico e eletrônico — não altera nem restaura características do
                painel definidas pelo fabricante.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border/60 bg-card p-4">
                  <h3 className="font-semibold mb-3">O que conseguimos tratar</h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Monitor gamer que não liga ou entra em ciclo de reinício",
                      "Falha de fonte interna, capacitores e conectores de alimentação",
                      "Backlight apagado com imagem visível apenas sob lanterna",
                      "Entradas HDMI/DisplayPort com mau contato ou sem sinal",
                    ].map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 bg-card p-4">
                  <h3 className="font-semibold mb-3">O que não prometemos</h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Manter, recuperar ou aumentar taxa de atualização (Hz)",
                      "Restaurar HDR, sincronização adaptativa ou perfil de cor de fábrica",
                      "Corrigir ghosting, uniformidade ou pixels mortos do painel",
                      "Substituir painel gamer sem orçamento personalizado por escrito",
                    ].map((t) => (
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

          <section id="garantia" className="scroll-mt-24 py-12 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Garantia de 90 dias: o que cobre e quando não se aplica
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border/60 p-4">
                  <h3 className="font-semibold mb-3">Coberto por 90 dias</h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Mão de obra executada sobre o defeito descrito na ordem de serviço",
                      "Peça substituída por nós, no mesmo ponto de falha",
                      "Reincidência do mesmo sintoma dentro do prazo, sem custo de nova bancada",
                    ].map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 p-4">
                  <h3 className="font-semibold mb-3">Não coberto</h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Defeito diferente do registrado na ordem de serviço",
                      "Queda, impacto, líquidos, umidade, insetos ou mau uso",
                      "Surto elétrico, raio ou instalação elétrica irregular no local",
                      "Painel trincado ou degradação natural do painel e do backlight",
                      "Abertura, intervenção de terceiros ou remoção do lacre de serviço",
                    ].map((t) => (
                      <li key={t} className="flex gap-2">
                        <X className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                A garantia é registrada por escrito na ordem de serviço, com data e descrição do reparo.
                Não há garantia universal sobre o equipamento inteiro — apenas sobre o que foi executado.
              </p>
            </div>
          </section>

          <section id="placa" className="scroll-mt-24 py-10 bg-muted/30">
            <div className="container max-w-4xl">
              <div className="rounded-2xl border border-border/60 bg-card p-5">
                <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                  A falha é do monitor ou da placa?
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Se o monitor liga e responde em outro computador, o problema costuma estar na placa de
                  vídeo ou na placa-mãe do seu PC. Nesses casos o atendimento correto é reparo eletrônico
                  em nível de componente, não conserto de monitor.
                </p>
                <a
                  href="/reparo-placa-de-video"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Ver conserto de placa (vídeo, mãe e eletrônica) →
                </a>
              </div>
            </div>
          </section>

          <section id="agendamento" className="scroll-mt-24 py-12 bg-background">
            <div className="container max-w-2xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Agendamento pelo WhatsApp
              </h2>
              <p className="text-muted-foreground mb-6 text-sm">
                Preencha os campos e a mensagem já sai pronta com modelo, sintoma, cidade e o valor
                inicial. Em seguida envie as fotos e o vídeo do defeito.
              </p>

              <div className="space-y-4 rounded-2xl border border-border/60 p-5 bg-card">
                <div>
                  <Label htmlFor="mon-modelo">Modelo do monitor</Label>
                  <Input
                    id="mon-modelo"
                    value={modelo}
                    onChange={(e) => setModelo(e.target.value)}
                    placeholder="Ex.: Dell P2419H, LG 24MK430, AOC 27G2"
                    maxLength={80}
                  />
                </div>

                <div>
                  <Label htmlFor="mon-sintoma">Sintoma principal</Label>
                  <select
                    id="mon-sintoma"
                    value={sintoma}
                    onChange={(e) => setSintoma(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Selecione…</option>
                    {SINTOMAS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="text-sm font-medium">O monitor mostra imagem?</legend>
                  <div className="mt-2 flex gap-2">
                    {(["sim", "nao"] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setMostraImagem(v)}
                        aria-pressed={mostraImagem === v}
                        className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                          mostraImagem === v
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:bg-muted"
                        }`}
                      >
                        {v === "sim" ? "Sim, mostra" : "Não mostra"}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <Label htmlFor="mon-detalhes">Detalhes adicionais</Label>
                  <Textarea
                    id="mon-detalhes"
                    value={detalhes}
                    onChange={(e) => setDetalhes(e.target.value)}
                    placeholder="Quando começou, se houve queda de energia, se já foi consertado antes…"
                    maxLength={200}
                    rows={3}
                  />
                </div>

                {loc?.city && (
                  <p className="text-xs text-muted-foreground">
                    Local detectado: <strong>{loc.neighborhood ? `${loc.neighborhood}, ` : ""}{loc.city}</strong> — vai junto na mensagem.
                  </p>
                )}

                <MediaRequiredNotice step="agendamento" />

                <Button asChild size="lg" className="w-full gap-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-no-quiz="true"
                    data-wa-source="conserto_monitor_form"
                    data-service="Conserto de monitor"
                    data-city={loc?.city || ""}
                    data-neighborhood={loc?.neighborhood || ""}
                    onClick={() =>
                      trackWhatsApp({
                        surface: "conserto_monitor_form",
                        service: "Conserto de monitor",
                        equipmentType: "Monitor",
                        placement: "form",
                        city: loc?.city,
                        neighborhood: loc?.neighborhood,
                        label: sintoma || "sem_sintoma",
                      })
                    }
                  >
                    <MessageCircle className="h-5 w-5" /> Enviar no WhatsApp com meus dados
                  </a>
                </Button>
              </div>
            </div>
          </section>

          <section id="faq" className="scroll-mt-24 py-12 bg-muted/40">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Perguntas frequentes sobre conserto de monitor
              </h2>
              <div className="space-y-3">
                {FAQ.map((f) => (
                  <details key={f.q} className="rounded-xl border border-border/60 bg-card p-4">
                    <summary className="cursor-pointer font-semibold">{f.q}</summary>
                    <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="py-10 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-xl font-bold mb-4">Serviços relacionados</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <a href="/manutencao-notebook" className="rounded-xl border border-border/60 p-4 text-center hover:bg-muted">
                  Manutenção de Notebook
                </a>
                <a href="/upgrade-hardware" className="rounded-xl border border-border/60 p-4 text-center hover:bg-muted">
                  Upgrade de Hardware
                </a>
                <a href="/informatica" className="rounded-xl border border-border/60 p-4 text-center hover:bg-muted">
                  TI &amp; Informática
                </a>
                <a href="/reparo-placa-de-video" className="rounded-xl border border-border/60 p-4 text-center hover:bg-muted sm:col-span-3">
                  Conserto de placa de vídeo e placa-mãe
                </a>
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

export default ConsertoMonitor;
