import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Check, Copy, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FacilitiesNav from "@/components/FacilitiesNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import InternalLinkHub from "@/components/InternalLinkHub";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WHATSAPP_NUMBER } from "@/lib/triagemMessage";
import { trackClick, trackWhatsApp } from "@/lib/track";

const SITE = "https://www.mestredosservicos.com.br";

interface Template {
  id: string;
  title: string;
  desc: string;
  message: string;
}

const TEMPLATES: Template[] = [
  {
    id: "virus",
    title: "Vírus, lentidão e pop-ups",
    desc: "Remoção de malware e limpeza com verificação antes e depois.",
    message:
      "Olá! Preciso de ajuda com vírus/lentidão.\n" +
      "• Equipamento (marca/modelo): \n" +
      "• Sistema (Windows/macOS): \n" +
      "• O que acontece (pop-ups, lentidão, travamentos): \n" +
      "• Quando começou: \n" +
      "• Tem arquivos importantes para preservar? (sim/não): \n" +
      "• Bairro/cidade: \n" +
      "Envio fotos/vídeo da tela em seguida.",
  },
  {
    id: "formatacao",
    title: "Formatação e reinstalação",
    desc: "Backup, formatação, drivers e configuração de programas.",
    message:
      "Olá! Quero formatar meu computador.\n" +
      "• Equipamento (marca/modelo): \n" +
      "• Sistema desejado: \n" +
      "• Precisa de backup dos arquivos? (sim/não): \n" +
      "• Tamanho aproximado dos dados: \n" +
      "• Programas essenciais para reinstalar: \n" +
      "• Bairro/cidade: \n" +
      "Envio fotos do equipamento em seguida.",
  },
  {
    id: "ssd-memoria",
    title: "Upgrade de SSD e memória",
    desc: "Troca de disco, clonagem e ampliação de RAM com teste final.",
    message:
      "Olá! Quero fazer upgrade de SSD/memória.\n" +
      "• Equipamento (marca/modelo): \n" +
      "• Memória atual e desejada: \n" +
      "• Disco atual (HD/SSD e capacidade): \n" +
      "• Quer clonar o sistema atual? (sim/não): \n" +
      "• Já tem as peças ou precisa de cotação?: \n" +
      "• Bairro/cidade: \n" +
      "Envio fotos da etiqueta do equipamento em seguida.",
  },
  {
    id: "wifi",
    title: "Wi-Fi e rede instável",
    desc: "Diagnóstico de sinal, cabeamento, roteador e pontos de acesso.",
    message:
      "Olá! Estou com problema de Wi-Fi/rede.\n" +
      "• Tipo de imóvel (casa/apartamento/comercial) e área aproximada: \n" +
      "• Operadora e plano: \n" +
      "• Roteador (marca/modelo): \n" +
      "• Sintoma (queda, lentidão, sem sinal em cômodos): \n" +
      "• Quantos aparelhos conectados: \n" +
      "• Bairro/cidade: \n" +
      "Envio fotos do roteador e do quadro de rede em seguida.",
  },
  {
    id: "empresarial",
    title: "Suporte empresarial (B2B)",
    desc: "Atendimento para empresas, condomínios e facilities.",
    message:
      "Olá! Quero suporte técnico para empresa.\n" +
      "• Empresa e CNPJ: \n" +
      "• Responsável e cargo: \n" +
      "• Endereço/unidade(s): \n" +
      "• Escopo (manutenção preventiva, rede, backup, CFTV, corretiva): \n" +
      "• Quantidade de equipamentos/pontos: \n" +
      "• Precisa de contrato ou nota fiscal? (sim/não): \n" +
      "Envio fotos do ambiente em seguida.",
  },
  {
    id: "urgencia",
    title: "Urgência / atendimento hoje",
    desc: "Quando o equipamento parou e o atendimento não pode esperar.",
    message:
      "Olá! Preciso de atendimento com urgência.\n" +
      "• Equipamento e problema: \n" +
      "• Desde quando parou: \n" +
      "• Bairro/cidade e ponto de referência: \n" +
      "• Melhor horário de hoje: \n" +
      "• Há risco (cheiro de queimado, faísca, água)? (sim/não): \n" +
      "Envio fotos/vídeo agora para a triagem.",
  },
];

const FAQ = [
  {
    q: "Por que preciso enviar fotos ou vídeo antes?",
    a: "A triagem com mídia evita visita desnecessária, acelera o diagnóstico e permite indicar a modalidade e a faixa de valor correta antes do agendamento.",
  },
  {
    q: "Essas mensagens substituem o orçamento?",
    a: "Não. Elas organizam as informações iniciais. O valor final só é confirmado após diagnóstico e sempre com aprovação prévia sua.",
  },
  {
    q: "Posso adaptar o texto?",
    a: "Sim. Copie, ajuste o que fizer sentido e envie. Quanto mais completo o preenchimento, mais rápida é a resposta.",
  },
];

const ModelosWhatsApp = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (t: Template) => {
    try {
      await navigator.clipboard.writeText(t.message);
      setCopiedId(t.id);
      window.setTimeout(() => setCopiedId((c) => (c === t.id ? null : c)), 2000);
    } catch {
      setCopiedId(null);
    }
    trackClick({
      event: "whatsapp_template_copy",
      category: "engagement",
      label: t.id,
      service: t.id,
      placement: "mid",
    });
  };

  const handleSend = (t: Template) => {
    trackWhatsApp({ label: `template_${t.id}`, service: t.id, placement: "mid", surface: "modelos_whatsapp" });
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Mensagens prontas para WhatsApp", item: `${SITE}/modelos-whatsapp` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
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
        <title>Mensagens prontas para WhatsApp por serviço | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Modelos de mensagem para copiar e colar no WhatsApp: vírus, formatação, SSD e memória, Wi-Fi, suporte empresarial e urgência. Envie as informações certas e agilize a triagem."
        />
        <link rel="canonical" href={`${SITE}/modelos-whatsapp`} />
        <meta property="og:title" content="Mensagens prontas para WhatsApp | Mestre dos Serviços" />
        <meta
          property="og:description"
          content="Copie e cole a mensagem certa por serviço e receba um retorno mais rápido na triagem."
        />
        <meta property="og:url" content={`${SITE}/modelos-whatsapp`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="container py-10 md:py-14">
            <PageBreadcrumbs
              className="mb-4"
              items={[{ name: "Início", href: "/" }, { name: "Mensagens prontas para WhatsApp" }]}
            />
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">
                Mensagens prontas para WhatsApp por serviço
              </h1>
              <p className="text-muted-foreground">
                Copie o modelo do seu caso, preencha os campos e envie junto com fotos ou vídeo.
                Isso é o que permite fazer a triagem antes de agendar — veja o fluxo completo em{" "}
                <Link to="/como-funciona" className="underline">
                  como funciona o atendimento
                </Link>
                .
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 mt-8">
              {TEMPLATES.map((t) => (
                <Card key={t.id} id={t.id} className="scroll-mt-24">
                  <CardContent className="p-5 flex flex-col h-full">
                    <h2 className="font-display text-lg font-bold">{t.title}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
                    <pre className="mt-4 whitespace-pre-wrap rounded-md bg-muted/50 p-3 text-sm font-sans text-foreground/90">
                      {t.message}
                    </pre>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" className="gap-2" onClick={() => handleCopy(t)}>
                        {copiedId === t.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copiedId === t.id ? "Copiado" : "Copiar mensagem"}
                      </Button>
                      <Button size="sm" className="gap-2" onClick={() => handleSend(t)}>
                        <MessageCircle className="h-4 w-4" />
                        Abrir no WhatsApp
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="max-w-3xl mt-12">
              <h2 className="font-display text-2xl font-bold mb-4">Perguntas frequentes</h2>
              <dl className="space-y-4">
                {FAQ.map((f) => (
                  <div key={f.q} className="rounded-lg border border-border/60 p-4">
                    <dt className="font-semibold">{f.q}</dt>
                    <dd className="text-sm text-muted-foreground mt-1">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <InternalLinkHub />
        </main>
        <FacilitiesNav currentPath="/modelos-whatsapp" />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ModelosWhatsApp;