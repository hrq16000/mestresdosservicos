import { useRef, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Phone, Clock, User, MessageCircle, Loader2 } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { trackLeadSubmit, trackWhatsApp } from "@/lib/track";
import { validateAttempt, markRateLimit, honeypotStyle } from "@/lib/antiSpam";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";

const phoneRe = /^[0-9()+\-.\s]{8,20}$/;

const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRe, "Telefone inválido.")
    .refine((v) => v.replace(/\D/g, "").length >= 8, "Telefone muito curto."),
  best_time: z.string().trim().min(1, "Escolha um horário.").max(60),
  message: z.string().trim().max(1000).optional(),
});

const TIMES = [
  "Agora (urgente)",
  "Hoje pela manhã",
  "Hoje à tarde",
  "Hoje à noite",
  "Amanhã pela manhã",
  "Amanhã à tarde",
];

interface Props {
  source?: string;
  title?: string;
  description?: string;
  defaultMessage?: string;
  className?: string;
  /**
   * Contexto extra (ex.: sintoma + tamanho da TV vindos do estimador).
   * Vai junto para o banco e prefill da mensagem do WhatsApp.
   */
  contextLines?: string[];
}

const LeadCaptureForm = ({
  source = "site",
  title = "Prefere que a gente te ligue?",
  description = "Deixe seu nome, telefone e o melhor horário. Retornamos rápido — sem custo.",
  defaultMessage = "",
  className = "",
  contextLines = [],
}: Props) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bestTime, setBestTime] = useState(TIMES[0]);
  const [message, setMessage] = useState(defaultMessage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [hp, setHp] = useState("");
  const mountedAt = useRef<number>(Date.now());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const v = validateAttempt({
      honeypot: hp,
      mountedAt: mountedAt.current,
      scope: `lead_${source}`,
      intervalMs: 15_000,
    });
    if (!v.ok) {
      if (v.reason === "rate_limited") {
        setError(`Aguarde ${Math.ceil((v.waitMs ?? 0) / 1000)}s antes de reenviar.`);
      } else {
        setError("Não foi possível enviar agora. Tente novamente em instantes.");
      }
      return;
    }
    const parsed = leadSchema.safeParse({ name, phone, best_time: bestTime, message });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Dados inválidos.");
      return;
    }
    setLoading(true);
    const contextBlock = contextLines.length
      ? "\n\nContexto:\n• " + contextLines.join("\n• ")
      : "";
    const fullMessage = (parsed.data.message || "") + contextBlock;
    const { error: dbError } = await supabase.from("leads").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      best_time: parsed.data.best_time,
      message: fullMessage.trim() || null,
      source,
      page_url: typeof window !== "undefined" ? window.location.href.slice(0, 500) : null,
      user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 500) : null,
    });
    setLoading(false);
    if (dbError) {
      setError("Não foi possível enviar agora. Tente o WhatsApp.");
      return;
    }
    markRateLimit(`lead_${source}`);
    trackLeadSubmit({
      surface: "lead_form",
      service: source,
      label: bestTime,
    });
    setDone(true);
  };

  if (done) {
    const ctx = contextLines.length ? `\n\nContexto:\n• ${contextLines.join("\n• ")}` : "";
    const waMsg = `Olá! Acabei de pedir retorno pelo site (${source}). Meu nome é ${name}.${
      defaultMessage ? `\n${defaultMessage}` : ""
    }${ctx}`;
    return (
      <Card className={`p-6 text-center ${className}`}>
        <CheckCircle2 className="h-10 w-10 text-secondary mx-auto mb-2" />
        <h3 className="font-display text-xl font-bold text-primary mb-1">Recebido!</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Vamos te ligar em {bestTime.toLowerCase()}. Se preferir adiantar, fale agora pelo WhatsApp.
        </p>
        <a
          href={`https://wa.me/5541997452053?text=${encodeURIComponent(waMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp({ surface: "lead_form_done", service: source })}
        >
          <Button variant="whatsapp" size="lg" className="gap-2">
            <MessageCircle className="h-5 w-5" /> Falar no WhatsApp
          </Button>
        </a>
      </Card>
    );
  }

  return (
    <Card className={`p-5 md:p-6 ${className}`}>
      <MediaRequiredNotice step="contato" className="mb-4" />
      <h3 className="font-display text-xl font-bold text-primary mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      {contextLines.length > 0 && (
        <ul className="mb-4 text-xs text-muted-foreground bg-muted/40 rounded-lg p-3 space-y-1">
          {contextLines.map((c) => (
            <li key={c}>• {c}</li>
          ))}
        </ul>
      )}
      <form onSubmit={submit} className="space-y-3" noValidate>
        {/* honeypot */}
        <div aria-hidden="true" style={honeypotStyle}>
          <label>
            Não preencher
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
          </label>
        </div>
        <div>
          <Label htmlFor="lead-name" className="text-xs uppercase tracking-wide text-muted-foreground">
            Nome
          </Label>
          <div className="relative mt-1">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="lead-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              className="pl-9"
              maxLength={120}
              required
            />
          </div>
        </div>
        <div>
          <Label htmlFor="lead-phone" className="text-xs uppercase tracking-wide text-muted-foreground">
            Telefone (com DDD)
          </Label>
          <div className="relative mt-1">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="lead-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(41) 99999-9999"
              className="pl-9"
              maxLength={20}
              required
            />
          </div>
        </div>
        <div>
          <Label htmlFor="lead-time" className="text-xs uppercase tracking-wide text-muted-foreground">
            Melhor horário
          </Label>
          <div className="relative mt-1">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select
              id="lead-time"
              value={bestTime}
              onChange={(e) => setBestTime(e.target.value)}
              className="w-full pl-9 h-10 rounded-md border border-input bg-background text-sm"
            >
              {TIMES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="cta-shine w-full gap-2" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Phone className="h-4 w-4" />}
          {loading ? "Enviando..." : "Quero receber a ligação"}
        </Button>
        <p className="text-[10px] text-muted-foreground text-center leading-tight">
          Ao enviar você aceita os{" "}
          <Link to="/termos-orcamento-pre-aprovado" className="underline">
            Termos
          </Link>
          . Não usamos seu telefone para spam.
        </p>
      </form>
    </Card>
  );
};

export default LeadCaptureForm;
