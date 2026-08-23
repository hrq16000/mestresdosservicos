import { invokeFunction } from "@/lib/invokeFunction";
import { useMemo, useState } from "react";
import { Link } from "@/lib/router-compat";
import { z } from "zod";
import { BellRing, CheckCircle2, ClipboardList, ShieldCheck, MessageCircle, Download, MailCheck } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import { downloadPmocPreviewPdf } from "@/lib/pmocChecklistPdf";
import { trackB2B } from "@/lib/trackB2B";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/checklist-pmoc";
const POLICY_VERSION = "2026-06-20";

const LeadSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(120),
  cargo: z.string().trim().max(80).optional().or(z.literal("")),
  organizacao: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("E-mail inválido").max(160),
  telefone: z.string().trim().min(10, "Telefone inválido").max(20),
  cidade: z.string().trim().max(80).optional().or(z.literal("")),
  unidades: z.coerce.number().int().min(1).max(5000).optional(),
  mensagem: z.string().trim().max(800).optional().or(z.literal("")),
  lgpd_consent: z.literal(true, { errorMap: () => ({ message: "É necessário aceitar a LGPD" }) }),
});

const CHECKLIST = [
  "Cadastro técnico de splits e centrais (marca, modelo, BTU/h, ano)",
  "Inspeções trimestrais com relatório fotográfico",
  "Higienização anual com produto registrado na Anvisa",
  "Verificações elétricas e de pressão de gás",
  "Análise de qualidade do ar interior (IAQ) — quando aplicável",
  "Plano mensal entregue ao síndico + responsável técnico designado",
];

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Checklist PMOC", item: `${SITE}${PATH}` },
  ],
};

const LeadMagnetPMOC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<null | {
    nome: string;
    organizacao: string | null;
    cidade: string | null;
    unidades: number | null;
    email: string;
    optinToken: string;
  }>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const generateToken = useMemo(
    () => () => {
      const bytes = new Uint8Array(24);
      (globalThis.crypto ?? window.crypto).getRandomValues(bytes);
      return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    },
    [],
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      nome: String(fd.get("nome") || ""),
      cargo: String(fd.get("cargo") || ""),
      organizacao: String(fd.get("organizacao") || ""),
      email: String(fd.get("email") || ""),
      telefone: String(fd.get("telefone") || ""),
      cidade: String(fd.get("cidade") || ""),
      unidades: fd.get("unidades") ? Number(fd.get("unidades")) : undefined,
      mensagem: String(fd.get("mensagem") || ""),
      lgpd_consent: fd.get("lgpd_consent") === "on",
    };
    const parsed = LeadSchema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (v && v[0]) fieldErrors[k] = v[0];
      }
      setErrors(fieldErrors);
      toast({ title: "Revise os campos", description: "Alguns dados precisam de atenção.", variant: "destructive" });
      return;
    }
    setErrors({});
    setLoading(true);
    const optinToken = generateToken();
    try {
      const { error } = await supabase.from("b2b_leads").insert({
        segmento: "condominio",
        nome: parsed.data.nome,
        cargo: parsed.data.cargo || null,
        organizacao: parsed.data.organizacao || null,
        email: parsed.data.email,
        telefone: parsed.data.telefone,
        cidade: parsed.data.cidade || null,
        unidades: parsed.data.unidades ?? null,
        mensagem: parsed.data.mensagem || null,
        origem: "pre_cadastro_pmoc",
        lead_magnet: "checklist-pmoc-prelaunch",
        lgpd_consent: true,
        lgpd_consent_at: new Date().toISOString(),
        lgpd_policy_version: POLICY_VERSION,
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 400) : null,
        pmoc_optin_token: optinToken,
      });
      if (error) throw error;
      // Dispara confirmação por e-mail (double opt-in). Best-effort: se o
      // domínio de e-mail ainda não estiver verificado, a função apenas
      // registra no log e o usuário pode usar o link de confirmação manual
      // exibido na tela de sucesso.
      try {
        await invokeFunction("pmoc-send-confirmation", {
          body: {
            email: parsed.data.email,
            nome: parsed.data.nome,
            token: optinToken,
          },
        });
      } catch (err) {
        console.warn("[pmoc-send-confirmation] noop:", err);
      }
      const payload = {
        nome: parsed.data.nome,
        organizacao: parsed.data.organizacao || null,
        cidade: parsed.data.cidade || null,
        unidades: parsed.data.unidades ?? null,
        email: parsed.data.email,
        optinToken,
      };
      setSubmitted(payload);
      trackB2B({
        event: "pmoc_signup",
        segment: "condominio",
        metadata: { city: payload.cidade, units: payload.unidades, stage: "pending_confirmation" },
      });
      toast({
        title: "Pré-cadastro recebido!",
        description:
          "Verifique seu e-mail para confirmar o cadastro e liberar o checklist PMOC completo (double opt-in LGPD).",
      });
    } catch (err) {
      console.error("[lead-magnet-pmoc] insert failed", err);
      toast({
        title: "Não foi possível enviar",
        description: "Tente novamente em alguns instantes ou fale com a gente no WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <FacilitiesPageShell
      path={PATH}
      title="Checklist PMOC para Condomínios — Pré-cadastro | Mestre dos Serviços"
      description="Pré-cadastro para receber o checklist de PMOC (Lei 13.589/2018) para condomínios em Curitiba. Lançamento em breve — atendimento B2B dedicado com consentimento LGPD."
      keywords="checklist PMOC, pré-cadastro condomínio, PMOC curitiba, manutenção predial"
      schemas={[BREADCRUMB]}
    >
      <section className="bg-hero py-14 md:py-20">
        <div className="container max-w-4xl text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
            <ClipboardList className="h-8 w-8 text-secondary" />
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
            Checklist PMOC para condomínios — entre na lista de pré-cadastro
          </h1>
          <p className="text-primary-foreground/85 text-lg">
            Estamos finalizando o nosso <strong>checklist de PMOC</strong> (Lei 13.589/2018).
            Faça o <strong>pré-cadastro</strong> e seja avisado(a) no lançamento.
            Precisa de orçamento agora? Abra um chamado B2B no nosso funil.
          </p>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container max-w-5xl grid lg:grid-cols-[1.1fr_1fr] gap-8">
          {/* Formulário de pré-cadastro */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-1">Pré-cadastro</h2>
            <p className="text-sm text-foreground/65 mb-5">Sem download agora — avisamos por e-mail no lançamento. Sem spam.</p>

            {submitted ? (
              <div className="rounded-lg border border-secondary/40 bg-secondary/10 p-5">
                <div className="flex items-center gap-2 mb-2 text-secondary font-semibold">
                  <MailCheck className="h-5 w-5" /> Confirme seu e-mail para liberar o PDF completo
                </div>
                <p className="text-sm text-foreground/85 mb-4">
                  Enviamos um <strong>link de confirmação</strong> para{" "}
                  <strong>{submitted.email}</strong>. Clique no link para validar o opt-in (LGPD) e
                  baixar o <strong>checklist PMOC completo</strong> (multi-página, personalizado).
                  Enquanto isso, você já pode baixar a <strong>prévia parcial</strong> abaixo.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 mb-3">
                  <Button asChild variant="hero" size="lg" className="gap-2">
                    <Link
                      to={`/pmoc/verificar?token=${encodeURIComponent(submitted.optinToken)}`}
                    >
                      <MailCheck className="h-5 w-5" /> Confirmar e baixar completo
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="gap-2"
                    onClick={() => {
                      void downloadPmocPreviewPdf({
                        nome: submitted.nome,
                        organizacao: submitted.organizacao,
                        cidade: submitted.cidade,
                        unidades: submitted.unidades,
                        policyVersion: POLICY_VERSION,
                      }).catch((err) => console.error("PMOC preview PDF failed", err));
                      trackB2B({ event: "pmoc_pdf_download", segment: "condominio" });
                    }}
                  >
                    <Download className="h-5 w-5" /> Baixar prévia (1 página)
                  </Button>
                </div>
                <Button asChild variant="ghost" size="sm" className="gap-2">
                  <Link to="/facilities/abrir-chamado?segment=condominio&scroll=1">
                    <MessageCircle className="h-4 w-4" /> Abrir chamado B2B agora
                  </Link>
                </Button>
                <p className="text-[11px] text-foreground/60 mt-3">
                  Consentimento LGPD registrado (versão {POLICY_VERSION}) em {new Date().toLocaleString("pt-BR")}.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="nome">Nome completo *</Label>
                    <Input id="nome" name="nome" required maxLength={120} aria-invalid={!!errors.nome} />
                    {errors.nome && <p className="text-xs text-destructive mt-1">{errors.nome}</p>}
                  </div>
                  <div>
                    <Label htmlFor="cargo">Cargo</Label>
                    <Input id="cargo" name="cargo" placeholder="Síndico, gestora, etc." maxLength={80} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="organizacao">Condomínio / Administradora</Label>
                  <Input id="organizacao" name="organizacao" maxLength={160} />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="email">E-mail *</Label>
                    <Input id="email" name="email" type="email" required maxLength={160} aria-invalid={!!errors.email} />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="telefone">WhatsApp *</Label>
                    <Input id="telefone" name="telefone" required maxLength={20} placeholder="(41) 9 9999-9999" aria-invalid={!!errors.telefone} />
                    {errors.telefone && <p className="text-xs text-destructive mt-1">{errors.telefone}</p>}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="cidade">Cidade / bairro</Label>
                    <Input id="cidade" name="cidade" maxLength={80} placeholder="Curitiba — Batel" />
                  </div>
                  <div>
                    <Label htmlFor="unidades">Nº de unidades</Label>
                    <Input id="unidades" name="unidades" type="number" min={1} max={5000} placeholder="Ex: 48" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="mensagem">Conte um pouco do escopo (opcional)</Label>
                  <Textarea id="mensagem" name="mensagem" maxLength={800} rows={3} placeholder="Ex: 14 splits, salão de festas, infiltração na garagem…" />
                </div>

                <div className="rounded-lg border border-border/60 bg-muted/30 p-3 flex items-start gap-3">
                  <Checkbox id="lgpd_consent" name="lgpd_consent" required />
                  <Label htmlFor="lgpd_consent" className="text-xs font-normal leading-snug">
                    Aceito a <Link to="/termos-orcamento-pre-aprovado" className="underline text-primary">Política de Privacidade (LGPD)</Link>
                    e autorizo o uso dos meus dados para envio do checklist e contato comercial sobre manutenção predial.
                    Posso revogar a qualquer momento.
                  </Label>
                </div>
                {errors.lgpd_consent && <p className="text-xs text-destructive">{errors.lgpd_consent}</p>}

                <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full gap-2">
                  <BellRing className="h-4 w-4" /> {loading ? "Enviando…" : "Quero ser avisado(a) no lançamento"}
                </Button>
              </form>
            )}
          </div>

          {/* Preview do checklist */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-bold">Prévia do que virá no checklist</h2>
            </div>
            <ul className="space-y-2 text-sm">
              {CHECKLIST.map((c, i) => (
                <li key={c} className="flex items-start gap-2 text-foreground/85">
                  <span className="flex w-5 h-5 items-center justify-center rounded-full bg-secondary/15 text-primary text-xs font-bold flex-shrink-0">{i + 1}</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-foreground/65 mt-4">
              Versão final será enviada por e-mail no lançamento (próxima fase).
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted/30">
        <div className="container max-w-3xl text-center">
          <p className="text-sm text-foreground/70 mb-4">
            Precisa atender um caso urgente? Abra um chamado no funil B2B.
          </p>
          <div className="flex justify-center">
            <B2BWhatsAppCTA segment="lead_magnet_pmoc" />
          </div>
        </div>
      </section>
    </FacilitiesPageShell>
  );
};

export default LeadMagnetPMOC;