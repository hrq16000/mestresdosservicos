import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { AlertTriangle, Clock, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import ServiceAreaMapCuritiba from "@/components/ServiceAreaMapCuritiba";
import { Button } from "@/components/ui/button";
import { isHojeAvailableBrasilia } from "@/lib/urgencyWindow";
import { trackWhatsApp, trackPhone, trackClick } from "@/lib/track";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/ajuda-urgente`;
const PHONE = "+5541997452053";

const PROBLEMAS = [
  { id: "sem-energia", label: "Sem energia / disjuntor caindo", servico: "Elétrica emergencial" },
  { id: "vazamento", label: "Vazamento de água", servico: "Hidráulica emergencial" },
  { id: "porta-travada", label: "Porta ou fechadura travada", servico: "Chaveiro / fechaduras" },
  { id: "equipamento-parado", label: "Computador ou equipamento parado", servico: "Informática urgente" },
  { id: "cftv-off", label: "Câmeras ou alarme fora do ar", servico: "CFTV emergencial" },
  { id: "outro", label: "Outro problema urgente", servico: "Atendimento urgente" },
];

const AjudaUrgente = () => {
  const [problema, setProblema] = useState<string>("");
  const [local, setLocal] = useState<string>("");
  const [disponivel, setDisponivel] = useState<boolean>(() => isHojeAvailableBrasilia());

  useEffect(() => {
    const id = window.setInterval(() => setDisponivel(isHojeAvailableBrasilia()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const selecionado = PROBLEMAS.find((p) => p.id === problema);
  const pronto = Boolean(selecionado && local.trim().length >= 3);

  const waHref = useMemo(() => {
    const linhas = [
      "Preciso de atendimento urgente.",
      selecionado ? `Problema: ${selecionado.label}` : null,
      local.trim() ? `Local: ${local.trim()}` : null,
      disponivel
        ? "Consigo enviar fotos e vídeos agora para triagem."
        : "Estou fora da janela de emergência do mesmo dia — pode me retornar no próximo horário disponível.",
    ].filter(Boolean);
    return `https://wa.me/5541997452053?text=${encodeURIComponent(linhas.join("\n"))}`;
  }, [selecionado, local, disponivel]);

  const faq = [
    {
      q: "O atendimento de emergência no mesmo dia funciona a qualquer hora?",
      a: "A janela de emergência para o mesmo dia vai das 06h às 16h (horário de Brasília). Fora dessa faixa, o pedido entra na fila do próximo horário disponível e é confirmado por WhatsApp.",
    },
    {
      q: "Preciso mandar fotos mesmo em urgência?",
      a: "Sim. Fotos e vídeos do cenário são obrigatórios: eles reduzem o tempo de diagnóstico, evitam visita perdida e permitem levar a peça certa na primeira ida.",
    },
    {
      q: "Quanto tempo até o técnico chegar em Curitiba?",
      a: "Em horário comercial, o deslocamento médio é de 25 a 40 minutos no centro e pericentro, 40 a 60 minutos no anel intermediário e 60 a 90 minutos nas bordas e região metropolitana.",
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Ajuda urgente agora", item: URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Ajuda Urgente Agora | Técnico de Emergência em Curitiba</title>
        <meta
          name="description"
          content="Precisa de técnico agora em Curitiba e região? Confirme a disponibilidade da janela de emergência, descreva o problema e fale direto no WhatsApp ou por telefone."
        />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Ajuda urgente agora — técnico de emergência em Curitiba" />
        <meta
          property="og:description"
          content="Confirme a disponibilidade imediata e seja direcionado ao WhatsApp ou telefone em segundos."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main id="main-content">
          <section className="bg-primary/5 border-b border-border py-8">
            <div className="container mx-auto px-4">
              <PageBreadcrumbs items={[{ name: "Início", href: "/" }, { name: "Ajuda urgente agora" }]} />
              <h1 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-3">
                Ajuda urgente agora em Curitiba e região
              </h1>
              <p className="text-foreground/85 max-w-[70ch]">
                Três passos rápidos: confirme a disponibilidade, diga o que está acontecendo e vá
                direto para o WhatsApp ou para a ligação — sem formulário longo.
              </p>

              <div
                role="status"
                className={`mt-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                  disponivel
                    ? "border-secondary/40 bg-secondary/10 text-secondary"
                    : "border-border bg-muted text-foreground/80"
                }`}
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                {disponivel
                  ? "Janela de emergência aberta — atendimento no mesmo dia sujeito à agenda"
                  : "Fora da janela de emergência (06h–16h) — pedido entra na fila do próximo horário"}
              </div>
            </div>
          </section>

          <section className="py-10" aria-labelledby="fluxo-urgente">
            <div className="container mx-auto px-4 max-w-3xl">
              <h2 id="fluxo-urgente" className="font-display text-2xl font-bold mb-4">
                1. Qual é o problema?
              </h2>
              <div className="grid gap-2 sm:grid-cols-2 mb-8">
                {PROBLEMAS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={problema === p.id}
                    onClick={() => {
                      setProblema(p.id);
                      trackClick({
                        event: "urgent_flow_problem",
                        category: "conversion",
                        label: p.id,
                        service: p.servico,
                        surface: "ajuda_urgente",
                      });
                    }}
                    className={`rounded-xl border p-3 text-left text-sm transition-colors ${
                      problema === p.id
                        ? "border-secondary bg-secondary/10 text-foreground"
                        : "border-border bg-card text-foreground/85 hover:border-secondary/50"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <h2 className="font-display text-2xl font-bold mb-3">2. Onde você está?</h2>
              <label htmlFor="local-urgente" className="block text-sm text-foreground/80 mb-2">
                Bairro e cidade (ex.: Portão, Curitiba)
              </label>
              <input
                id="local-urgente"
                value={local}
                maxLength={120}
                onChange={(e) => setLocal(e.target.value.slice(0, 120))}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground mb-8"
                placeholder="Bairro, cidade"
                autoComplete="address-level3"
              />

              <h2 className="font-display text-2xl font-bold mb-3">3. Fale agora</h2>
              {!pronto && (
                <p className="text-sm text-foreground/70 mb-3" role="note">
                  Selecione o problema e informe bairro/cidade para liberar o contato direto com o
                  contexto já preenchido.
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild={pronto}
                  disabled={!pronto}
                  size="lg"
                  variant="secondary"
                  className="gap-2"
                >
                  {pronto ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsApp({
                          surface: "ajuda_urgente",
                          placement: "final",
                          label: "urgente_whatsapp",
                          service: selecionado?.servico,
                          city: local,
                        })
                      }
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      Chamar no WhatsApp com o contexto
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      Chamar no WhatsApp com o contexto
                    </span>
                  )}
                </Button>
                <Button asChild size="lg" variant="outline" className="gap-2">
                  <a
                    href={`tel:${PHONE}`}
                    aria-label="Ligar para (41) 9 9745-2053"
                    onClick={() =>
                      trackPhone({
                        surface: "ajuda_urgente",
                        placement: "final",
                        label: "urgente_ligacao",
                        service: selecionado?.servico,
                        city: local,
                      })
                    }
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    Ligar (41) 9 9745-2053
                  </a>
                </Button>
              </div>

              <div className="mt-6 rounded-xl border border-border bg-card p-4 flex gap-3">
                <AlertTriangle className="h-5 w-5 text-secondary shrink-0" aria-hidden="true" />
                <p className="text-sm text-foreground/85">
                  Risco imediato de incêndio, choque, vazamento de gás ou alagamento estrutural:
                  acione primeiro os serviços públicos de emergência (193 / 199) e desligue a chave
                  geral antes de qualquer tentativa de reparo.
                </p>
              </div>
            </div>
          </section>

          <ServiceAreaMapCuritiba className="bg-muted/30" />

          <section className="py-12" aria-labelledby="faq-urgente">
            <div className="container mx-auto px-4 max-w-3xl">
              <h2 id="faq-urgente" className="font-display text-2xl font-bold mb-5">
                Perguntas frequentes sobre atendimento urgente
              </h2>
              <dl className="space-y-4">
                {faq.map((f) => (
                  <div key={f.q} className="rounded-xl border border-border bg-card p-4">
                    <dt className="font-semibold text-foreground mb-1">{f.q}</dt>
                    <dd className="text-sm text-foreground/85 leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-foreground/75 mt-6">
                Não é urgente? Veja{" "}
                <Link to="/como-funciona" className="underline text-secondary">
                  como funciona o atendimento
                </Link>{" "}
                e a{" "}
                <Link to="/precos" className="underline text-secondary">
                  tabela de preços
                </Link>
                .
              </p>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default AjudaUrgente;
