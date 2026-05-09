import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  Users,
  MapPin,
  ShieldCheck,
  Sparkles,
  HandshakeIcon as Handshake,
  Loader2,
  Locate,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { toast } from "sonner";
import { trackCommunity, trackPartner } from "@/lib/track";
import { detectByGPS, detectByIP, getUserLocation } from "@/lib/userLocation";

const COMMUNITY_URL = "https://chat.whatsapp.com/Kfhxluk8mb7BRGNIuMoLdt";
const PARTNER_WA = "5541997452053";

const FAQ = [
  {
    q: "Como funcionam os prestadores parceiros pelo Brasil?",
    a: "Em Curitiba e Região Metropolitana o atendimento é direto pela nossa equipe. Em outras cidades acionamos um prestador parceiro avaliado da nossa rede, que te atende com o mesmo padrão de qualidade.",
  },
  {
    q: "Os valores são iguais em todas as cidades?",
    a: "Não. Em Curitiba e RM os preços partem de R$ 99,99 (até 30 minutos). Fora dessa região, os valores variam conforme o parceiro local, custo de deslocamento e complexidade do serviço — você sempre recebe o orçamento antes de aprovar.",
  },
  {
    q: "Qual o prazo de atendimento?",
    a: "Em Curitiba/RM atendemos no mesmo dia para urgências (sujeito à agenda). Em outras cidades, o prazo depende da disponibilidade do parceiro local — normalmente entre 24h e 72h.",
  },
  {
    q: "Como é garantida a qualidade do parceiro?",
    a: "Cada parceiro passa por validação de cadastro e é avaliado pelos clientes. Se o serviço não for entregue conforme combinado, abrimos uma mediação direta no grupo de suporte.",
  },
  {
    q: "Como entro na comunidade?",
    a: "Basta clicar no botão acima — você será direcionado ao grupo do WhatsApp. Não compartilhamos seu número fora do grupo e você pode sair quando quiser.",
  },
  {
    q: "Quero ser prestador parceiro. Como funciona?",
    a: "Preencha o formulário 'Quero ser parceiro' nesta página. Analisamos sua cobertura, especialidade e enviamos o convênio. Sem mensalidade — comissionamos por serviço executado.",
  },
];

const Comunidade = () => {
  const [partnerOpen, setPartnerOpen] = useState(false);

  // Partner form state
  const [pName, setPName] = useState("");
  const [pPhone, setPPhone] = useState("");
  const [pCity, setPCity] = useState("");
  const [pState, setPState] = useState("");
  const [pSpecialty, setPSpecialty] = useState("");
  const [pNotes, setPNotes] = useState("");
  const [detected, setDetected] = useState<{ city?: string; state?: string; source?: string } | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [detecting, setDetecting] = useState(false);

  useEffect(() => {
    if (!partnerOpen) return;
    // Pré-popula com localização salva
    const saved = getUserLocation();
    if (saved?.city && !pCity) setPCity(saved.city);
    // Tenta detectar UF/Cidade automaticamente
    autoDetect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partnerOpen]);

  const autoDetect = async () => {
    setDetecting(true);
    setConfirmed(false);
    try {
      // 1) GPS (mais preciso)
      const gps = await detectByGPS();
      if (gps?.city) {
        setDetected({ city: gps.city, source: "GPS" });
        if (!pCity) setPCity(gps.city);
        return;
      }
      // 2) IP/operadora (fallback)
      const ip = await fetch("https://ipapi.co/json/", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
      if (ip?.city) {
        setDetected({ city: ip.city, state: ip.region_code || ip.region, source: "IP/operadora" });
        if (!pCity) setPCity(ip.city);
        if (!pState && ip.region_code) setPState(ip.region_code);
        return;
      }
      setDetected(null);
      toast.message("Não conseguimos detectar — preencha manualmente.");
    } finally {
      setDetecting(false);
    }
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pName.trim().length < 2) return toast.error("Informe seu nome.");
    if (pPhone.replace(/\D/g, "").length < 10) return toast.error("Telefone inválido.");
    if (!pCity.trim()) return toast.error("Informe sua cidade.");
    if (!pState.trim()) return toast.error("Informe o estado (UF).");
    if (!pSpecialty.trim()) return toast.error("Informe sua especialidade.");
    if (!confirmed)
      return toast.error("Confirme se a cidade/UF detectada está correta.");

    trackPartner({
      city: pCity,
      neighborhood: pState,
      service: pSpecialty,
      label: `partner_${pState.toLowerCase()}`,
      surface: "comunidade_form",
    });

    const text = encodeURIComponent(
      [
        "*Nova candidatura — Prestador Parceiro Mestre dos Serviços*",
        "",
        `*Nome:* ${pName}`,
        `*Telefone:* ${pPhone}`,
        `*Cidade/UF:* ${pCity} / ${pState}`,
        `*Especialidade:* ${pSpecialty}`,
        pNotes ? `*Observações:* ${pNotes}` : "",
        detected?.source ? `_Localização auto-detectada via ${detected.source} e confirmada pelo candidato._` : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
    window.open(`https://wa.me/${PARTNER_WA}?text=${text}`, "_blank", "noopener,noreferrer");
    toast.success("Candidatura enviada! Vamos te chamar no WhatsApp.");
  };

  const handleJoin = (surface: string) => {
    trackCommunity({ surface, label: "join_whatsapp_group" });
  };

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Faça Parte da Nossa Comunidade | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Entre na comunidade do Mestre dos Serviços no WhatsApp. Clientes, prestadores parceiros em todo o Brasil, dicas, ofertas e atendimento rápido."
        />
        <link rel="canonical" href="https://mestredosservicos.com.br/comunidade" />
      </Helmet>

      {/* Hero */}
      <section className="container py-12 md:py-16 max-w-3xl">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Users className="h-4 w-4" /> Comunidade
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Faça parte da nossa comunidade
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            Clientes e prestadores parceiros em <strong>todo o Brasil</strong>.
            Receba dicas, promoções e atendimento direto pelo WhatsApp.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          {[
            { icon: Sparkles, title: "Ofertas exclusivas", desc: "Promoções e descontos para membros." },
            { icon: MapPin, title: "Cobertura nacional", desc: "Curitiba/RM + parceiros pelo Brasil." },
            { icon: ShieldCheck, title: "Atendimento confiável", desc: "Profissionais avaliados, Termos claros." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border/60 bg-card p-4">
              <Icon className="h-5 w-5 text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        {/* Resumo de termos antes de entrar no grupo */}
        <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 md:p-5 mb-6">
          <div className="flex items-start gap-3 mb-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-foreground text-base">
                Termos e regras de uso do grupo
              </h2>
              <p className="text-xs text-muted-foreground">
                Ao entrar no grupo você concorda com as regras abaixo.
              </p>
            </div>
          </div>
          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
            <li>
              <strong className="text-foreground">Atendimento:</strong> dúvidas e
              orçamentos rápidos. Solicitações urgentes pelo nosso WhatsApp oficial.
            </li>
            <li>
              <strong className="text-foreground">Responsabilidade:</strong> serviços
              fora de Curitiba/RM são executados por parceiros locais — valores e prazos
              variam conforme a região e a disponibilidade do prestador.
            </li>
            <li>
              <strong className="text-foreground">Privacidade:</strong> não
              compartilhamos seu número fora do grupo. Você pode sair a qualquer momento.
            </li>
            <li>
              <strong className="text-foreground">Conduta:</strong> proibido spam,
              ofensas ou divulgação de serviços de terceiros sem autorização.
            </li>
          </ul>
          <p className="text-xs text-muted-foreground mt-3">
            Leia os{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline text-primary">
              Termos e Condições completos
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button asChild variant="whatsapp" size="lg" className="gap-2 cta-shine">
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleJoin("comunidade_hero")}
            >
              <MessageCircle className="h-5 w-5" /> Entrar na comunidade no WhatsApp
            </a>
          </Button>
          <p className="text-[11px] text-muted-foreground text-center max-w-md">
            Ao entrar você confirma a leitura das regras acima e dos{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline">
              Termos
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Quero ser parceiro */}
      <section className="bg-muted/30 border-y border-border/50 py-12">
        <div className="container max-w-3xl">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3">
              <Handshake className="h-4 w-4" /> Para profissionais
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Quero ser parceiro
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Cadastre-se para análise de cobertura na sua cidade. Sem mensalidade —
              comissão por serviço executado.
            </p>
          </div>

          {!partnerOpen ? (
            <div className="text-center">
              <Button size="lg" onClick={() => setPartnerOpen(true)} className="gap-2">
                <Handshake className="h-5 w-5" /> Quero ser parceiro
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handlePartnerSubmit}
              className="rounded-2xl border border-border bg-card p-5 md:p-6 space-y-4"
            >
              {/* Detecção automática */}
              <div className="rounded-lg border border-dashed border-primary/40 bg-primary/5 p-3">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-start gap-2">
                    <Locate className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">Localização detectada</p>
                      <p className="text-xs text-muted-foreground">
                        {detecting
                          ? "Detectando sua cidade…"
                          : detected
                          ? `${detected.city}${detected.state ? " / " + detected.state : ""} — via ${detected.source}`
                          : "Não detectada — preencha manualmente abaixo."}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={autoDetect}
                    disabled={detecting}
                    className="h-8"
                  >
                    {detecting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Detectar"}
                  </Button>
                </div>
                <Label className="flex items-center gap-2 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="h-4 w-4 accent-primary"
                  />
                  Confirmo que cidade e UF acima estão corretas (ou ajustei abaixo).
                </Label>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="p-name">Nome</Label>
                  <Input id="p-name" value={pName} onChange={(e) => setPName(e.target.value)} required />
                </div>
                <div>
                  <Label htmlFor="p-phone">WhatsApp</Label>
                  <Input id="p-phone" type="tel" value={pPhone} onChange={(e) => setPPhone(e.target.value)} placeholder="(00) 00000-0000" required />
                </div>
                <div>
                  <Label htmlFor="p-city">Cidade</Label>
                  <Input id="p-city" value={pCity} onChange={(e) => setPCity(e.target.value)} required />
                </div>
                <div>
                  <Label htmlFor="p-state">UF</Label>
                  <Input id="p-state" maxLength={2} value={pState} onChange={(e) => setPState(e.target.value.toUpperCase())} placeholder="PR" required />
                </div>
              </div>
              <div>
                <Label htmlFor="p-spec">Especialidade</Label>
                <Input
                  id="p-spec"
                  value={pSpecialty}
                  onChange={(e) => setPSpecialty(e.target.value)}
                  placeholder="Ex: Eletricista, Encanador, Marido de Aluguel, TI…"
                  required
                />
              </div>
              <div>
                <Label htmlFor="p-notes">Observações (opcional)</Label>
                <Textarea
                  id="p-notes"
                  rows={3}
                  value={pNotes}
                  onChange={(e) => setPNotes(e.target.value)}
                  placeholder="Bairros que atende, anos de experiência, ferramenta própria…"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button type="submit" className="gap-2 flex-1">
                  <CheckCircle2 className="h-4 w-4" /> Enviar candidatura
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setPartnerOpen(false)}
                  className="sm:flex-none"
                >
                  Cancelar
                </Button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Sua candidatura abre o WhatsApp com a equipe de cobertura. Resposta em
                até 48h úteis.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-12 max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
          Perguntas frequentes
        </h2>
        <p className="text-muted-foreground text-sm text-center mb-6">
          Tudo sobre comunidade, parceiros e cobertura nacional.
        </p>
        <Accordion type="single" collapsible className="bg-card border border-border rounded-2xl px-2">
          {FAQ.map((item, i) => (
            <AccordionItem key={i} value={`q-${i}`}>
              <AccordionTrigger className="text-left text-sm md:text-base px-3">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground px-3">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-8">
          <Button asChild variant="whatsapp" size="lg" className="gap-2">
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleJoin("comunidade_faq")}
            >
              <MessageCircle className="h-5 w-5" /> Entrar na comunidade
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Comunidade;