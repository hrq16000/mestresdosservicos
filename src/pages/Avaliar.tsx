import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useSearchParams } from "@/lib/router-compat";
import { Star, Loader2, CheckCircle2, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { trackReviewOpen, trackReviewSubmit } from "@/lib/track";
import { validateAttempt, markRateLimit, honeypotStyle } from "@/lib/antiSpam";

const PHONE = "5541997452053";
/** Guarda local para evitar reenvio duplicado da mesma OS. */
const sentKey = (p: string) => `avaliacao_enviada_${p || "sem_os"}`;

/**
 * Página pública de avaliação pós-atendimento (link enviado pelo WhatsApp / QR code).
 * A avaliação entra como pendente e só vai ao ar depois da aprovação no painel.
 */
const Avaliar = () => {
  const [params] = useSearchParams();
  const protocol = params.get("os") || "";
  const servicoParam = params.get("servico") || "";
  const cidadeParam = params.get("cidade") || "";
  const bairroParam = params.get("bairro") || "";

  const [nome, setNome] = useState(params.get("nome") || "");
  const [servico, setServico] = useState(servicoParam);
  const [cidade, setCidade] = useState(cidadeParam);
  const [bairro, setBairro] = useState(bairroParam);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [texto, setTexto] = useState("");
  const [autoriza, setAutoriza] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [touched, setTouched] = useState(false);
  const [duplicado, setDuplicado] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(Date.now());

  useEffect(() => {
    try {
      if (localStorage.getItem(sentKey(protocol))) setDuplicado(true);
    } catch {}
    trackReviewOpen({
      label: protocol || "sem_protocolo",
      service: servicoParam || undefined,
      city: cidadeParam || undefined,
      neighborhood: bairroParam || undefined,
      surface: "review_page",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const erros = useMemo(() => {
    const e: string[] = [];
    if (rating < 1) e.push("Escolha de 1 a 5 estrelas.");
    if (nome.trim().length < 2) e.push("Informe seu nome.");
    if (texto.trim().length < 10) e.push("Conte em poucas palavras como foi o atendimento (mín. 10 caracteres).");
    return e;
  }, [rating, nome, texto]);

  const enviar = async () => {
    setTouched(true);
    if (erros.length) {
      toast.error(erros[0]);
      return;
    }
    if (duplicado) {
      toast.error("Já recebemos uma avaliação para esta Ordem de Serviço.");
      return;
    }
    const guard = validateAttempt({
      honeypot,
      mountedAt: mountedAt.current,
      scope: `avaliar_${protocol || "geral"}`,
      minElapsedMs: 2500,
      intervalMs: 60_000,
    });
    if (!guard.ok) {
      toast.error(
        guard.reason === "rate_limited"
          ? "Aguarde alguns instantes antes de enviar novamente."
          : "Não conseguimos validar o envio. Revise os campos e tente de novo.",
      );
      return;
    }
    setEnviando(true);
    try {
      const { error } = await supabase.from("testimonials").insert({
        author_name: nome.trim().slice(0, 80),
        servico: servico.trim() || "Atendimento geral",
        cidade: cidade.trim() || null,
        bairro: bairro.trim() || null,
        rating,
        testimonial_text: texto.trim().slice(0, 1200),
        protocol: protocol || null,
        publish_authorized: autoriza,
        source: "avaliacao_pos_atendimento",
        is_approved: false,
        is_published: false,
        is_blocked: false,
        is_featured: false,
      } as never);
      if (error) throw error;
      markRateLimit(`avaliar_${protocol || "geral"}`);
      try {
        localStorage.setItem(sentKey(protocol), new Date().toISOString());
      } catch {}
      trackReviewSubmit({
        label: `${rating}_estrelas`,
        value: rating,
        service: servico || undefined,
        city: cidade || undefined,
        neighborhood: bairro || undefined,
        surface: "review_page",
      });
      setEnviado(true);
    } catch (err) {
      console.error(err);
      toast.error("Não conseguimos registrar sua avaliação agora. Tente novamente em instantes.");
    } finally {
      setEnviando(false);
    }
  };

  const invalid = (cond: boolean) =>
    touched && cond ? "border-destructive ring-2 ring-destructive/40 animate-pulse" : "";

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Avaliar atendimento | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Avalie com estrelas o atendimento da Mestre dos Serviços em Curitiba e região e autorize (ou não) a publicação do seu depoimento no site."
        />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="/avaliar" />
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto max-w-2xl px-4 py-10">
        {enviado ? (
          <Card className="p-6 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h1 className="font-display text-2xl font-bold">Obrigado pela sua avaliação!</h1>
            <p className="text-sm text-muted-foreground">
              {autoriza
                ? "Seu depoimento passará por uma conferência rápida antes de aparecer no site."
                : "Registramos sua nota apenas para uso interno — nada será publicado no site."}
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button asChild variant="whatsapp" className="min-h-11">
                <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener">
                  <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" className="min-h-11">
                <Link to="/">Voltar ao início</Link>
              </Button>
            </div>
          </Card>
        ) : (
          <>
            <h1 className="font-display text-3xl font-bold text-foreground">Como foi o seu atendimento?</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Leva menos de 1 minuto. {protocol && <>Ordem de Serviço <strong>{protocol}</strong>.</>}
            </p>

            <Card className="mt-6 space-y-5 p-5">
              {duplicado && (
                <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-200">
                  Já registramos uma avaliação para esta Ordem de Serviço neste dispositivo. Se precisar corrigir algo,
                  fale com a gente pelo WhatsApp.
                </div>
              )}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={honeypotStyle}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
              <div className="space-y-2">
                <Label>Sua nota</Label>
                <div
                  className={`flex gap-1 rounded-lg p-1 w-fit ${invalid(rating < 1)}`}
                  role="radiogroup"
                  aria-label="Nota de 1 a 5 estrelas"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} estrela${n > 1 ? "s" : ""}`}
                      onMouseEnter={() => setHover(n)}
                      onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(n)}
                      className="min-h-11 min-w-11 flex items-center justify-center"
                    >
                      <Star
                        className={`h-8 w-8 transition-transform ${
                          (hover || rating) >= n ? "fill-primary text-primary scale-110" : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="av-nome">Seu nome</Label>
                <Input
                  id="av-nome"
                  value={nome}
                  maxLength={80}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Ana P."
                  className={invalid(nome.trim().length < 2)}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="av-servico">Serviço realizado</Label>
                  <Input
                    id="av-servico"
                    value={servico}
                    maxLength={80}
                    onChange={(e) => setServico(e.target.value)}
                    placeholder="Ex.: Conserto de TV"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="av-cidade">Cidade</Label>
                  <Input
                    id="av-cidade"
                    value={cidade}
                    maxLength={60}
                    onChange={(e) => setCidade(e.target.value)}
                    placeholder="Curitiba"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="av-bairro">Bairro (opcional)</Label>
                <Input
                  id="av-bairro"
                  value={bairro}
                  maxLength={60}
                  onChange={(e) => setBairro(e.target.value)}
                  placeholder="Batel"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="av-texto">Sua experiência</Label>
                <Textarea
                  id="av-texto"
                  value={texto}
                  rows={4}
                  maxLength={1200}
                  onChange={(e) => setTexto(e.target.value)}
                  placeholder="O que funcionou bem? O que podemos melhorar?"
                  className={invalid(texto.trim().length < 10)}
                />
              </div>

              <label className="flex items-start gap-2 text-sm">
                <Checkbox
                  checked={autoriza}
                  onCheckedChange={(v) => setAutoriza(v === true)}
                  className="mt-0.5"
                  aria-label="Autorizo a publicação do depoimento no site"
                />
                <span>
                  Autorizo a publicação do meu depoimento (nome, cidade/bairro e texto) no site da Mestre dos Serviços.
                  Posso pedir a remoção a qualquer momento pelo WhatsApp.
                </span>
              </label>

              {touched && erros.length > 0 && (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                  {erros.map((e) => (
                    <p key={e}>• {e}</p>
                  ))}
                </div>
              )}

              <Button variant="hero" className="w-full min-h-11" onClick={enviar} disabled={enviando || duplicado}>
                {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Star className="h-4 w-4" />}
                Enviar avaliação
              </Button>
              <p className="text-xs text-muted-foreground">
                Avaliações passam por conferência antes de irem ao ar e apenas as autorizadas são publicadas.
              </p>
              <p className="text-xs text-muted-foreground">
                Seus dados são tratados conforme a{" "}
                <a href="/politica-de-privacidade" target="_blank" rel="noopener" className="underline">
                  Política de Privacidade e LGPD
                </a>
                . Você pode revogar a autorização de publicação a qualquer momento.
              </p>
            </Card>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Avaliar;
