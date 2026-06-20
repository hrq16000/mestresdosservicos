import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Download, CheckCircle2, ClipboardList, ShieldCheck, MessageCircle } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { buildB2BWhatsAppLink } from "@/lib/whatsappB2B";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";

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
  "Cadastro técnico de todos os splits e centrais (marca, modelo, capacidade BTU/h, ano)",
  "Mapa de localização das máquinas e dos pontos de tomada de ar exterior",
  "Inspeção trimestral: filtros, serpentina, bandejas e drenos",
  "Higienização anual com produto registrado na Anvisa",
  "Verificação de pressão de gás e correntes elétricas",
  "Análise da qualidade do ar interior (PMV/IAQ) — quando aplicável",
  "Relatório fotográfico + planilha mensal entregue ao síndico",
  "Responsável técnico designado e cronograma assinado",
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
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
        origem: "lead_magnet_pmoc",
        lead_magnet: "checklist-pmoc-v1",
        lgpd_consent: true,
        lgpd_consent_at: new Date().toISOString(),
        lgpd_policy_version: POLICY_VERSION,
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 400) : null,
      });
      if (error) throw error;
      setSubmitted(true);
      toast({ title: "Tudo certo!", description: "Checklist liberado abaixo. Em breve entramos em contato." });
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
      title="Checklist PMOC + Orçamento Rápido para Condomínios | Mestre dos Serviços"
      description="Baixe o checklist de PMOC (Lei 13.589/2018) para condomínios em Curitiba e receba um orçamento rápido de manutenção predial. Formulário com consentimento LGPD e atendimento B2B dedicado."
      keywords="checklist PMOC, lead magnet condomínio, PMOC curitiba, orçamento manutenção predial"
      schemas={[BREADCRUMB]}
    >
      <section className="bg-hero py-14 md:py-20">
        <div className="container max-w-4xl text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
            <ClipboardList className="h-8 w-8 text-secondary" />
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
            Checklist PMOC + Orçamento rápido para o seu condomínio
          </h1>
          <p className="text-primary-foreground/85 text-lg">
            Receba o nosso <strong>checklist de inspeção PMOC</strong> (Lei 13.589/2018) — o mesmo que entregamos
            aos síndicos atendidos — e um <strong>orçamento rápido</strong> de manutenção predial em até 24h.
          </p>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container max-w-5xl grid lg:grid-cols-[1.1fr_1fr] gap-8">
          {/* Formulário */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-1">Preencha para receber</h2>
            <p className="text-sm text-foreground/65 mb-5">Atendimento B2B dedicado, sem spam.</p>

            {submitted ? (
              <div className="rounded-lg border border-secondary/40 bg-secondary/10 p-5">
                <div className="flex items-center gap-2 mb-2 text-secondary font-semibold">
                  <CheckCircle2 className="h-5 w-5" /> Checklist liberado!
                </div>
                <p className="text-sm text-foreground/85 mb-4">
                  Os critérios completos estão à direita. Em breve um especialista B2B
                  entra em contato com o orçamento personalizado para o seu condomínio.
                </p>
                <Button asChild variant="whatsapp" size="lg" className="gap-2">
                  <a
                    href={buildB2BWhatsAppLink({ segment: "lead_magnet_pmoc", extra: "Já preenchi o formulário do checklist PMOC no site." })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" /> Falar agora no WhatsApp B2B
                  </a>
                </Button>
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
                  <Download className="h-4 w-4" /> {loading ? "Enviando…" : "Liberar checklist + orçamento"}
                </Button>
              </form>
            )}
          </div>

          {/* Preview do checklist */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-bold">O que vai no checklist</h2>
            </div>
            <ul className={`space-y-2 text-sm ${submitted ? "" : "blur-sm select-none"}`}>
              {CHECKLIST.map((c, i) => (
                <li key={c} className="flex items-start gap-2 text-foreground/85">
                  <span className="flex w-5 h-5 items-center justify-center rounded-full bg-secondary/15 text-primary text-xs font-bold flex-shrink-0">{i + 1}</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            {!submitted && (
              <p className="text-xs text-foreground/65 mt-4">
                Conteúdo liberado após o envio do formulário.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted/30">
        <div className="container max-w-3xl text-center">
          <p className="text-sm text-foreground/70 mb-4">
            Prefere falar agora? Atendimento B2B dedicado no WhatsApp.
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