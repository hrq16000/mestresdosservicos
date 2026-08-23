import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Star, Copy, Check, QrCode, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildReviewUrl, buildReviewRequestVariant } from "@/lib/reviewLink";
import { trackClick } from "@/lib/track";
import { toast } from "sonner";

const CANONICAL = "https://www.mestredosservicos.com.br/como-avaliar";

const passos = [
  { t: "Abra o link de avaliação", d: "Ele chega pelo WhatsApp assim que a Ordem de Serviço é concluída, ou pelo QR code impresso no comprovante." },
  { t: "Escolha as estrelas", d: "De 1 a 5. A nota é o campo mais importante — escreva o comentário só se quiser." },
  { t: "Autorize (ou não) a publicação", d: "Você marca se aceita que o depoimento apareça no site. Sem autorização, a avaliação fica só para uso interno." },
  { t: "Envie", d: "Pronto. A avaliação passa por moderação e, se autorizada, é publicada em /depoimentos com o número da OS." },
];

const faq = [
  { q: "Preciso me identificar?", a: "Basta o primeiro nome. Publicamos nome e sobrenome abreviado (ex.: 'Marcos S.') e o bairro, nunca telefone ou endereço." },
  { q: "Posso avaliar sem autorizar a publicação?", a: "Sim. A autorização é um campo separado e opcional — a nota continua valendo para nosso controle de qualidade." },
  { q: "Posso pedir para remover meu depoimento depois?", a: "Sim, a qualquer momento. Use a página de exclusão de dados ou fale no WhatsApp com o número da OS." },
  { q: "Quanto tempo leva para aparecer no site?", a: "Normalmente em até 48 horas úteis, após a moderação." },
  { q: "Perdi o link de avaliação, e agora?", a: "Abra /avaliar e informe o número da Ordem de Serviço. Se não lembrar, pedimos no WhatsApp com os 4 últimos dígitos do seu telefone." },
];

const ComoAvaliar = () => {
  const [os, setOs] = useState("");
  const [servico, setServico] = useState("");
  const [copied, setCopied] = useState(false);
  const link = buildReviewUrl({ protocol: os || undefined, servico: servico || undefined, source: "pagina_como_avaliar" });

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success("Link copiado com UTMs preservados.");
    trackClick({ event: "review_link_copy", category: "reviews", label: os || "sem_os", service: servico, surface: "como_avaliar" });
    setTimeout(() => setCopied(false), 2000);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "Como avaliar o atendimento da Mestre dos Serviços",
        description: "Passo a passo para deixar sua avaliação em estrelas após a Ordem de Serviço.",
        step: passos.map((p, i) => ({ "@type": "HowToStep", position: i + 1, name: p.t, text: p.d })),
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
        <title>Como avaliar o atendimento | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Passo a passo para deixar sua avaliação em estrelas após a Ordem de Serviço, autorizar a publicação e gerar o link rastreável de avaliação."
        />
        <link rel="canonical" href={CANONICAL} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Header />
      <main id="main-content" className="container py-10 max-w-3xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold">Como avaliar o atendimento</h1>
        <p className="text-muted-foreground mt-2">
          Leva menos de 1 minuto. Sua nota ajuda outros clientes de Curitiba e região a escolherem com segurança.
        </p>

        <ol className="mt-8 space-y-4">
          {passos.map((p, i) => (
            <li key={p.t} className="flex gap-4 rounded-xl border border-border p-5">
              <span className="h-8 w-8 shrink-0 rounded-full bg-primary/10 text-primary grid place-items-center font-bold text-sm">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold">{p.t}</p>
                <p className="text-sm text-muted-foreground mt-1">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-10 rounded-xl border border-border p-6">
          <h2 className="font-semibold flex items-center gap-2">
            <QrCode className="h-4 w-4 text-primary" /> Gerar link rastreável de avaliação
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Para a equipe: gera o link com UTMs (origem, serviço e OS) já embutidos.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <div>
              <Label htmlFor="os">Número da OS (opcional)</Label>
              <Input id="os" value={os} onChange={(e) => setOs(e.target.value.toUpperCase())} placeholder="MDS-2026-0001" />
            </div>
            <div>
              <Label htmlFor="servico">Serviço (opcional)</Label>
              <Input id="servico" value={servico} onChange={(e) => setServico(e.target.value)} placeholder="Conserto de TV" />
            </div>
          </div>
          <p className="text-[11px] break-all mt-3 text-muted-foreground bg-muted rounded-md p-2">{link}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Button size="sm" onClick={copy}>
              {copied ? <Check className="h-4 w-4 mr-1.5" /> : <Copy className="h-4 w-4 mr-1.5" />} Copiar link
            </Button>
            <Button
              size="sm"
              variant="outline"
              asChild
              onClick={() =>
                trackClick({ event: "review_request_whatsapp", category: "reviews", label: os || "sem_os", service: servico, surface: "como_avaliar" })
              }
            >
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  buildReviewRequestVariant({ protocol: os || undefined, servico: servico || undefined, source: "pagina_como_avaliar" })
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enviar pedido no WhatsApp
              </a>
            </Button>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Perguntas frequentes</h2>
          <div className="mt-4 space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="rounded-lg border border-border p-4">
                <summary className="font-medium cursor-pointer text-sm">{f.q}</summary>
                <p className="text-sm text-muted-foreground mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-2">
          <Button asChild>
            <Link to="/avaliar">
              <Star className="h-4 w-4 mr-1.5" /> Avaliar agora
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/depoimentos">Ver depoimentos publicados</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/excluir-meus-dados">
              <ShieldCheck className="h-4 w-4 mr-1.5" /> Excluir meus dados
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default ComoAvaliar;
