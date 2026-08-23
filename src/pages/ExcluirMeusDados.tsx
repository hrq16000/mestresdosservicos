import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { ShieldCheck, Trash2, Clock, FileCheck2, AlertTriangle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { trackClick } from "@/lib/track";

const CANONICAL = "https://www.mestredosservicos.com.br/excluir-meus-dados";
const WA_NUMBER = "5541997452053";
const STORAGE_KEY = "mds_delete_requests";

const ESCOPOS = [
  { id: "fotos", label: "Fotos e vídeos enviados no atendimento", ret: "Excluídos em até 5 dias úteis (retenção padrão: 12 meses)." },
  { id: "depoimento", label: "Depoimento/avaliação publicada no site", ret: "Despublicado em até 48h úteis; registro de moderação mantido por 5 anos." },
  { id: "contato", label: "Dados de contato (nome, telefone, e-mail)", ret: "Anonimizados em até 15 dias, exceto no que a OS exigir por lei." },
  { id: "os", label: "Histórico de Ordens de Serviço", ret: "Mantido por 5 anos (CDC/garantia) — anonimizamos o que for possível." },
];

const RETENCAO = [
  { icon: Clock, t: "Prazo de resposta", d: "Confirmamos o recebimento na hora (protocolo) e concluímos em até 15 dias, conforme art. 18 da LGPD." },
  { icon: FileCheck2, t: "Registro de retenção", d: "Toda solicitação gera um protocolo com data, escopo pedido, o que foi excluído e o que foi legalmente retido." },
  { icon: AlertTriangle, t: "Limites legais", d: "Notas fiscais, Ordens de Serviço e registros de aceite de termos não podem ser apagados antes do prazo legal (5 anos)." },
];

const genProtocol = () =>
  `EXC-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

const ExcluirMeusDados = () => {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [os, setOs] = useState("");
  const [motivo, setMotivo] = useState("");
  const [escopos, setEscopos] = useState<string[]>(["fotos"]);
  const [protocolo, setProtocolo] = useState<string | null>(null);

  const toggle = (id: string) =>
    setEscopos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nome.trim().length < 3) return toast.error("Informe seu nome completo.");
    if (telefone.replace(/\D/g, "").length < 10) return toast.error("Informe um WhatsApp válido com DDD.");
    if (escopos.length === 0) return toast.error("Selecione ao menos um item para exclusão.");

    const p = genProtocol();
    const registro = {
      protocolo: p,
      nome,
      telefone,
      os,
      escopos,
      motivo,
      solicitado_em: new Date().toISOString(),
      status: "recebida",
    };
    try {
      const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify([registro, ...prev].slice(0, 20)));
    } catch {
      /* storage indisponível — o protocolo segue pelo WhatsApp */
    }
    setProtocolo(p);
    trackClick({ event: "lgpd_delete_request", category: "privacidade", label: p, surface: "excluir_dados" });

    const texto = [
      "*Solicitação de exclusão de dados (LGPD)*",
      `Protocolo: *${p}*`,
      `Nome: ${nome}`,
      `WhatsApp: ${telefone}`,
      os ? `OS: ${os}` : "OS: não informada",
      "",
      "Itens solicitados:",
      ...escopos.map((id) => `• ${ESCOPOS.find((x) => x.id === id)?.label}`),
      motivo ? `\nMotivo: ${motivo}` : "",
      "",
      "Confirmo que sou o titular dos dados acima.",
    ]
      .filter(Boolean)
      .join("\n");

    // quiz-allowed: solicitação LGPD de exclusão de dados, fora do funil comercial
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: RETENCAO.map((r) => ({
      "@type": "Question",
      name: r.t,
      acceptedAnswer: { "@type": "Answer", text: r.d },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Excluir meus dados e anexos (LGPD) | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Solicite a exclusão dos seus dados, fotos e vídeos enviados no atendimento. Você recebe protocolo, registro de retenção e confirmação pelo WhatsApp."
        />
        <link rel="canonical" href={CANONICAL} />
        <meta name="robots" content="index,follow" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Header />
      <main id="main-content" className="container py-10 max-w-3xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 text-primary" /> Excluir meus dados e anexos
        </h1>
        <p className="text-muted-foreground mt-2">
          Direito garantido pela LGPD (art. 18). Você escolhe o que deve ser apagado, recebe um protocolo na hora e a
          confirmação do que foi excluído — e do que precisa ficar retido por obrigação legal.
        </p>

        {protocolo && (
          <div className="mt-6 rounded-xl border border-primary/40 bg-primary/5 p-5">
            <p className="font-semibold text-primary flex items-center gap-2">
              <FileCheck2 className="h-4 w-4" /> Solicitação registrada — protocolo {protocolo}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Enviamos sua solicitação pelo WhatsApp. Guarde este protocolo: ele identifica o pedido, o escopo e o
              registro de retenção. Se a janela do WhatsApp não abriu,{" "}
              <a
                className="underline"
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Protocolo de exclusão de dados ${protocolo}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                clique aqui
              </a>
              .
            </p>
          </div>
        )}

        <form onSubmit={submit} className="mt-8 rounded-xl border border-border p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="nome">Nome completo *</Label>
              <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={120} />
            </div>
            <div>
              <Label htmlFor="tel">WhatsApp usado no atendimento *</Label>
              <Input id="tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(41) 9 9999-9999" required maxLength={20} />
            </div>
          </div>
          <div>
            <Label htmlFor="os">Número da Ordem de Serviço (se souber)</Label>
            <Input id="os" value={os} onChange={(e) => setOs(e.target.value.toUpperCase())} placeholder="MDS-2026-0001" maxLength={30} />
          </div>

          <fieldset>
            <legend className="text-sm font-medium mb-2">O que você quer excluir? *</legend>
            <div className="space-y-3">
              {ESCOPOS.map((it) => (
                <label key={it.id} className="flex gap-3 items-start rounded-lg border border-border p-3 cursor-pointer">
                  <Checkbox checked={escopos.includes(it.id)} onCheckedChange={() => toggle(it.id)} className="mt-0.5" />
                  <span>
                    <span className="text-sm font-medium block">{it.label}</span>
                    <span className="text-xs text-muted-foreground">{it.ret}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <Label htmlFor="motivo">Motivo (opcional)</Label>
            <Textarea id="motivo" value={motivo} onChange={(e) => setMotivo(e.target.value)} maxLength={500} rows={3} />
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            <Trash2 className="h-4 w-4 mr-1.5" /> Solicitar exclusão e confirmar no WhatsApp
          </Button>
          <p className="text-[11px] text-muted-foreground">
            A confirmação de titularidade é feita pelo WhatsApp informado no atendimento. Leia também a{" "}
            <Link to="/politica-de-privacidade" className="underline">
              Política de Privacidade e LGPD
            </Link>
            .
          </p>
        </form>

        <section className="mt-10 grid sm:grid-cols-3 gap-4">
          {RETENCAO.map((r) => (
            <div key={r.t} className="rounded-xl border border-border p-5">
              <r.icon className="h-5 w-5 text-primary" />
              <p className="font-semibold text-sm mt-2">{r.t}</p>
              <p className="text-xs text-muted-foreground mt-1">{r.d}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default ExcluirMeusDados;
