import { invokeFunction } from "@/lib/invokeFunction";
import { useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { z } from "zod";
import { Building2, Loader2, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { trackB2B } from "@/lib/trackB2B";
import { buildB2BWhatsAppLink } from "@/lib/whatsappB2B";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";

/**
 * Formulário enxuto de orçamento B2B com CNPJ.
 * Cria um lead em b2b_leads (sem RLS extra, valida server-side via policies)
 * e abre o WhatsApp B2B com contexto já preenchido. Em caso de falha de rede,
 * faz fallback navegando para o funil completo /facilities/abrir-chamado.
 */
const onlyDigits = (s: string) => s.replace(/\D+/g, "");

const Schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(120),
  organizacao: z.string().trim().min(2, "Informe a empresa/condomínio").max(160),
  cnpj: z
    .string()
    .trim()
    .transform(onlyDigits)
    .refine((v) => v.length === 14, "CNPJ deve ter 14 dígitos"),
  email: z.string().trim().email("E-mail inválido").max(180),
  telefone: z
    .string()
    .trim()
    .transform(onlyDigits)
    .refine((v) => v.length >= 10 && v.length <= 13, "Telefone inválido"),
  mensagem: z.string().trim().max(600).optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "É necessário aceitar a LGPD." }),
  }),
});

type Props = {
  segment?: "condominio" | "imobiliaria" | "empresa";
  surface?: string;
  className?: string;
};

const B2BCnpjQuickForm = ({
  segment = "condominio",
  surface = "facilities_hub",
  className = "",
}: Props) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const raw = {
      nome: String(fd.get("nome") || ""),
      organizacao: String(fd.get("organizacao") || ""),
      cnpj: String(fd.get("cnpj") || ""),
      email: String(fd.get("email") || ""),
      telefone: String(fd.get("telefone") || ""),
      mensagem: String(fd.get("mensagem") || ""),
      consent: fd.get("consent") === "on",
    };
    const parsed = Schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    const data = parsed.data;

    try {
      const { data: resp, error } = await invokeFunction("b2b-intake", {
        body: {
          nome: data.nome,
          organizacao: data.organizacao,
          cnpj: data.cnpj,
          email: data.email,
          telefone: data.telefone,
          mensagem: data.mensagem || null,
          segmento: segment,
          cidade: "Curitiba",
          origem: surface,
        },
      });
      if (error || !resp?.ok || !resp?.protocol) {
        throw error ?? new Error("intake_failed");
      }
      const protocol: string = resp.protocol;
      const waUrl: string = resp.waUrl ?? buildB2BWhatsAppLink({
        segment,
        organization: `${data.organizacao} (CNPJ ${data.cnpj})`,
        extra: `Protocolo: ${protocol}.`,
      });

      trackB2B({
        event: "b2b_intake_submit",
        segment,
        protocol,
        metadata: { surface, source: "quick_cnpj_form", origin: "b2b-intake" },
      });

      toast({
        title: "Solicitação recebida ✅",
        description: `Protocolo ${protocol}. Abrindo WhatsApp B2B…`,
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
      const params = new URLSearchParams({
        protocol,
        segment,
        surface,
        org: data.organizacao,
      });
      navigate(`/facilities/chamado-recebido?${params.toString()}`);
    } catch (err) {
      console.warn("b2b-intake fallback", err);
      // Fallback: navega para o funil completo com prefill
      toast({
        title: "Vamos continuar no funil completo",
        description: "Preencha mais alguns detalhes para abrir seu chamado.",
      });
      navigate(
        `/facilities/abrir-chamado?segment=${segment}&org=${encodeURIComponent(data.organizacao)}&scroll=1`,
      );
    } finally {
      setLoading(false);
    }
  };

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={name} className="block text-xs font-semibold text-foreground/80 mb-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        {...props}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/40"
      />
      {errors[name] && <p className="text-xs text-destructive mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-border bg-card p-6 shadow-sm ${className}`}
      aria-label="Formulário de orçamento B2B com CNPJ"
    >
      <MediaRequiredNotice step="contato" className="mb-4" />
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-lg bg-secondary/15 text-primary flex items-center justify-center">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display font-bold text-foreground">Orçamento B2B com CNPJ</h3>
          <p className="text-xs text-foreground/65">Resposta humana em minutos via WhatsApp</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {field("nome", "Nome do responsável", { type: "text", required: true, autoComplete: "name", maxLength: 120 })}
        {field("organizacao", "Empresa / Condomínio", { type: "text", required: true, maxLength: 160 })}
        {field("cnpj", "CNPJ", { type: "text", inputMode: "numeric", required: true, maxLength: 18, placeholder: "00.000.000/0000-00" })}
        {field("email", "E-mail corporativo", { type: "email", required: true, autoComplete: "email", maxLength: 180 })}
        {field("telefone", "WhatsApp / telefone", { type: "tel", inputMode: "tel", required: true, autoComplete: "tel", maxLength: 20, placeholder: "(41) 9 9999-9999" })}
        <div>
          <label htmlFor="mensagem" className="block text-xs font-semibold text-foreground/80 mb-1">
            Mensagem (opcional)
          </label>
          <input
            id="mensagem"
            name="mensagem"
            type="text"
            maxLength={600}
            placeholder="Ex.: PMOC + plantão 24h para 80 unidades"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/40"
          />
        </div>
      </div>

      <label className="mt-4 flex items-start gap-2 text-xs text-foreground/75">
        <input type="checkbox" name="consent" className="mt-0.5" required />
        <span>
          Concordo que meus dados sejam usados para retorno comercial, conforme a{" "}
          <a href="/lgpd" className="underline text-primary">LGPD</a>.
        </span>
      </label>
      {errors.consent && <p className="text-xs text-destructive mt-1">{errors.consent}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-3 font-semibold text-secondary-foreground hover:bg-secondary/90 transition disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
        {loading ? "Enviando…" : "Solicitar orçamento via WhatsApp"}
      </button>
      <p className="mt-2 text-[11px] text-foreground/55 text-center">
        Geramos um protocolo único e abrimos o WhatsApp B2B com o contexto preenchido.
      </p>
    </form>
  );
};

export default B2BCnpjQuickForm;