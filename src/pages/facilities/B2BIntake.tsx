import RequestIntentFields from "@/components/RequestIntentFields";
import NeighborhoodSuggestions from "@/components/NeighborhoodSuggestions";
import { RESOLUTION_DEADLINES, FAST_DIAGNOSIS_NOTICE, normalizeIntent, requestIntentLine } from "@/lib/requestTiming";
import { getUserLocation, detectByIP } from "@/lib/userLocation";
import { cityHasNoEmergency } from "@/config/cityMinimums";
import { invokeFunction } from "@/lib/invokeFunction";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "@/lib/router-compat";
import { z } from "zod";
import {
  CheckCircle2,
  ClipboardList,
  MessageCircle,
  ShieldCheck,
  Building2,
  Briefcase,
  Home,
  AlertTriangle,
} from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { buildB2BWhatsAppLink, type B2BSegment } from "@/lib/whatsappB2B";
import { trackB2B } from "@/lib/trackB2B";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/abrir-chamado";
const POLICY_VERSION = "2026-06-20";

/**
 * Mapeia o segmento do CTA -> valor permitido pelo CHECK da tabela b2b_leads
 * (condominio | imobiliaria | empresa | alto_padrao | outro).
 */
const SEGMENT_TO_DB: Record<B2BSegment, "condominio" | "imobiliaria" | "empresa" | "alto_padrao" | "outro"> = {
  condominio: "condominio",
  imobiliaria: "imobiliaria",
  empresa: "empresa",
  alto_padrao: "alto_padrao",
  garantia: "outro",
  lead_magnet_pmoc: "condominio",
};

const SEGMENT_LABEL: Record<B2BSegment, string> = {
  condominio: "Condomínio",
  imobiliaria: "Imobiliária",
  empresa: "Empresa / Clínica",
  alto_padrao: "Alto padrão",
  garantia: "Garantia estendida",
  lead_magnet_pmoc: "Checklist PMOC",
};

const ESCOPOS = [
  "Elétrica",
  "Hidráulica",
  "Impermeabilização",
  "Pintura",
  "Gesso / Drywall",
  "Pedreiro / Reformas",
  "Montagem de móveis",
  "Ar-condicionado / PMOC",
  "CFTV / Câmeras",
  "Interfone / Portaria",
  "Fechaduras / Controle de acesso",
  "Informática / Redes",
  "Laudo técnico / ART",
  "Plantão 24h emergencial",
] as const;

const URGENCIAS = RESOLUTION_DEADLINES.map(label => ({ value: label, label, sla: label === RESOLUTION_DEADLINES[0] ? FAST_DIAGNOSIS_NOTICE : "Data do atendimento confirmada após avaliação." }));

const FUNNEL_STEPS = [
  { n: 1, t: "Análise do escopo", d: "Engenheiro de plantão revisa categorias e urgência." },
  { n: 2, t: "Visita / Orçamento", d: "Visita técnica ou orçamento remoto com fotos." },
  { n: 3, t: "Agendamento", d: "Plano de execução + janela e responsável técnico." },
] as const;

const Schema = z.object({
  segmento: z.enum(["condominio", "imobiliaria", "empresa", "alto_padrao", "garantia", "lead_magnet_pmoc"]),
  nome: z.string().trim().min(2, "Informe seu nome").max(120),
  cargo: z.string().trim().max(80).optional().or(z.literal("")),
  organizacao: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("E-mail inválido").max(160),
  telefone: z.string().trim().min(10, "Telefone inválido").max(20),
  cidade: z.string().trim().max(80).optional().or(z.literal("")),
  unidades: z.coerce.number().int().min(1).max(5000).optional(),
  urgencia: z.enum(RESOLUTION_DEADLINES),
  escopos: z.array(z.string()).min(1, "Selecione pelo menos uma categoria"),
  mensagem: z.string().trim().min(10, "Descreva o escopo (mínimo 10 caracteres)").max(2000),
  has_preventive_contract: z.enum(["sim", "nao", "nao_sei"]),
  lgpd_consent: z.literal(true, { errorMap: () => ({ message: "É necessário aceitar a LGPD" }) }),
});

const SEG_ICON = {
  condominio: Building2,
  imobiliaria: Briefcase,
  empresa: Briefcase,
  alto_padrao: Home,
  garantia: ShieldCheck,
  lead_magnet_pmoc: ClipboardList,
} as const;

/** Gera um número de protocolo curto baseado em timestamp + hash do email. */
const buildProtocol = (email: string) => {
  const ts = Date.now().toString(36).toUpperCase().slice(-6);
  let hash = 0;
  for (let i = 0; i < email.length; i++) hash = (hash * 31 + email.charCodeAt(i)) >>> 0;
  const suffix = hash.toString(36).toUpperCase().slice(0, 3);
  return `B2B-${ts}-${suffix}`;
};

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Abrir chamado B2B", item: `${SITE}${PATH}` },
  ],
};

const B2BIntake = () => {
  const { toast } = useToast();
  const [params] = useSearchParams();
  const initialSegment = (params.get("segment") as B2BSegment) || "condominio";
  const initialCity = params.get("city") || "";
  const initialOrg = params.get("org") || "";
  const initialService = params.get("service") || "";
  const initialCaseSlug = params.get("fromCase") || "";
  const initialMessage = initialService
    ? `Olá! Vi o case ${initialCaseSlug || "publicado"} e preciso de um escopo parecido de ${initialService}${initialCity ? ` em ${initialCity}` : ""}. Podem avaliar?`
    : "";

  const [segmento, setSegmento] = useState<B2BSegment>(
    (["condominio", "imobiliaria", "empresa", "alto_padrao", "garantia", "lead_magnet_pmoc"] as B2BSegment[]).includes(initialSegment)
      ? initialSegment
      : "condominio",
  );
  const [urgencia, setUrgencia] = useState<string>("");
  const [intent, setIntent] = useState("");
  const [city, setCity] = useState(initialCity);
  const [neighborhood, setNeighborhood] = useState("");
  useEffect(() => { let cancelled = false; void detectByIP().then(loc => { if (!cancelled && loc) { setCity(c => c || loc.city); if (!initialCity || initialCity === loc.city) setNeighborhood(n => n || loc.neighborhood || ""); } }); return () => { cancelled = true; }; }, [initialCity]);
  const noEmergency = cityHasNoEmergency(city);
  useEffect(() => { if (noEmergency) setEscopos(xs => xs.filter(x => x !== "Plantão 24h emergencial")); }, [noEmergency]);
  const [escopos, setEscopos] = useState<string[]>([]);
  const [preventivo, setPreventivo] = useState<"sim" | "nao" | "nao_sei">("nao_sei");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<{
    protocol: string;
    whatsappUrl: string;
    urgenciaLabel: string;
    slaLabel: string;
    showWarrantyRecommendation: boolean;
    email: string;
  } | null>(null);

  useEffect(() => {
    // Scroll suave para o formulário quando vier de CTA externo
    if (typeof window !== "undefined" && params.get("scroll") === "1") {
      window.scrollTo({ top: 320, behavior: "smooth" });
    }
  }, [params]);

  const SegIcon = SEG_ICON[segmento];

  const toggleEscopo = (e: string) =>
    setEscopos((prev) => (prev.includes(e) ? prev.filter((x) => x !== e) : [...prev, e]));

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (!normalizeIntent(intent) || !urgencia || !city.trim() || !neighborhood.trim()) { toast({ title: "Confira objetivo, prazo, cidade e bairro.", variant: "destructive" }); return; }
    const fd = new FormData(ev.currentTarget);
    const raw = {
      segmento,
      nome: String(fd.get("nome") || ""),
      cargo: String(fd.get("cargo") || ""),
      organizacao: String(fd.get("organizacao") || ""),
      email: String(fd.get("email") || ""),
      telefone: String(fd.get("telefone") || ""),
      cidade: String(fd.get("cidade") || ""),
      unidades: fd.get("unidades") ? Number(fd.get("unidades")) : undefined,
      urgencia,
      escopos,
      mensagem: String(fd.get("mensagem") || ""),
      has_preventive_contract: preventivo,
      lgpd_consent: fd.get("lgpd_consent") === "on",
    };
    const parsed = Schema.safeParse(raw);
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
    const protocol = buildProtocol(parsed.data.email);

    const urgenciaObj = URGENCIAS.find((u) => u.value === parsed.data.urgencia);
    const urgenciaLabel = urgenciaObj?.label ?? parsed.data.urgencia;
    const slaLabel = noEmergency ? "Somente com agendamento; não atendemos emergência." : urgenciaObj?.sla ?? "";
    const hasPreventiveBool = parsed.data.has_preventive_contract === "sim";
    const showWarrantyRecommendation = parsed.data.has_preventive_contract !== "sim";
    const escoposLine = parsed.data.escopos.join(", ");
    const mensagemCompleta = [
      `Protocolo: ${protocol}`,
      `Segmento: ${SEGMENT_LABEL[segmento]}`,
      requestIntentLine(intent),
      `Prazo para resolver: ${urgenciaLabel}`,
      `Local: ${neighborhood}, ${city}`,
      slaLabel ? `SLA estimado: ${slaLabel}` : null,
      `Categorias: ${escoposLine}`,
      parsed.data.unidades ? `Unidades/itens: ${parsed.data.unidades}` : null,
      `Contrato preventivo ativo: ${parsed.data.has_preventive_contract === "sim" ? "Sim" : parsed.data.has_preventive_contract === "nao" ? "Não" : "Não sei"}`,
      "",
      "Descrição:",
      parsed.data.mensagem,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const { error } = await supabase.from("b2b_leads").insert({
        segmento: SEGMENT_TO_DB[segmento],
        nome: parsed.data.nome,
        cargo: parsed.data.cargo || null,
        organizacao: parsed.data.organizacao || null,
        email: parsed.data.email,
        telefone: parsed.data.telefone,
        cidade: parsed.data.cidade || null,
        unidades: parsed.data.unidades ?? null,
        mensagem: mensagemCompleta,
        origem: `intake:${segmento}`,
        lead_magnet: null,
        protocol,
        urgencia: parsed.data.urgencia,
        sla_label: slaLabel,
        escopos: parsed.data.escopos,
        has_preventive_contract: parsed.data.has_preventive_contract === "nao_sei" ? null : hasPreventiveBool,
        lgpd_consent: true,
        lgpd_consent_at: new Date().toISOString(),
        lgpd_policy_version: POLICY_VERSION,
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 400) : null,
      });
      if (error) throw error;

      const whatsappUrl = buildB2BWhatsAppLink({
        segment: segmento,
        city: parsed.data.cidade,
        organization: parsed.data.organizacao,
        extra: `Protocolo ${protocol}. ${requestIntentLine(intent)}. Prazo para resolver: ${urgenciaLabel}. Bairro: ${neighborhood}. Categorias: ${escoposLine}.\n\n${parsed.data.mensagem}`,
      });

      // Tracking + notificação ao admin (best-effort, não bloqueia UI).
      trackB2B({
        event: "b2b_intake_submit",
        segment: SEGMENT_TO_DB[segmento],
        protocol,
        metadata: {
          urgencia: parsed.data.urgencia,
          escopos: parsed.data.escopos,
          unidades: parsed.data.unidades ?? null,
          has_preventive_contract: parsed.data.has_preventive_contract,
          fromCase: params.get("fromCase") ?? null,
        },
      });
      void invokeFunction("notify-b2b-lead", {
        body: {
          protocol,
          segmento: SEGMENT_TO_DB[segmento],
          nome: parsed.data.nome,
          email: parsed.data.email,
          telefone: parsed.data.telefone,
          organizacao: parsed.data.organizacao || null,
          cidade: parsed.data.cidade || null,
          unidades: parsed.data.unidades ?? null,
          urgencia: urgenciaLabel,
          sla_label: slaLabel,
          escopos: parsed.data.escopos,
          mensagem: mensagemCompleta,
          has_preventive_contract:
            parsed.data.has_preventive_contract === "nao_sei" ? null : hasPreventiveBool,
          origem: `intake:${segmento}`,
        },
      });

      setSubmitted({
        protocol,
        whatsappUrl,
        urgenciaLabel,
        slaLabel,
        showWarrantyRecommendation,
        email: parsed.data.email,
      });
      toast({
        title: `Chamado ${protocol} aberto`,
        description: "Continue no WhatsApp para falar com um especialista B2B agora.",
      });
    } catch (err) {
      console.error("[b2b-intake] insert failed", err);
      toast({
        title: "Não foi possível abrir o chamado",
        description: "Tente novamente em alguns instantes.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const headerCopy = useMemo(() => {
    switch (segmento) {
      case "condominio":
        return "Abertura de chamado para síndicos e administradoras";
      case "imobiliaria":
        return "Abertura de chamado para imobiliárias";
      case "alto_padrao":
        return "Abertura de chamado de alto padrão (sigilo e premium)";
      case "empresa":
        return "Abertura de chamado para empresas e clínicas";
      case "garantia":
        return "Abertura de chamado de garantia estendida";
      case "lead_magnet_pmoc":
        return "Pré-cadastro: checklist PMOC + diagnóstico";
      default:
        return "Abertura de chamado B2B";
    }
  }, [segmento]);

  return (
    <FacilitiesPageShell
      path={PATH}
      title="Abrir Chamado B2B (Condomínio, Imobiliária, Empresa) | Mestre dos Serviços Curitiba"
      description="Abra um chamado B2B detalhado para manutenção predial, PMOC, garantia estendida ou serviços recorrentes em Curitiba e RMC. Funil rápido com escopo, urgência e protocolo único."
      keywords="abrir chamado, manutenção predial curitiba, b2b facilities, condomínio, imobiliária, garantia estendida"
      schemas={[BREADCRUMB]}
    >
      <section className="bg-hero py-12 md:py-16">
        <div className="container max-w-4xl text-center">
          <div className="w-14 h-14 mx-auto mb-3 bg-secondary/20 rounded-2xl flex items-center justify-center">
            <SegIcon className="h-7 w-7 text-secondary" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            {headerCopy}
          </h1>
          <p className="text-primary-foreground/85 text-base md:text-lg">
            Funil B2B dedicado, igual ao fluxo de abertura de ticket: nos conte
            <strong> escopo</strong>, <strong>urgência</strong> e
            <strong> contato</strong> — geramos um <strong>protocolo único</strong> e seguimos no WhatsApp B2B.
          </p>
          <ol className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-3xl mx-auto">
            {FUNNEL_STEPS.map((s) => (
              <li
                key={s.n}
                className="rounded-lg bg-primary-foreground/5 border border-primary-foreground/15 p-3"
              >
                <div className="flex items-center gap-2 text-secondary font-semibold text-sm mb-1">
                  <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs">
                    {s.n}
                  </span>
                  {s.t}
                </div>
                <p className="text-xs text-primary-foreground/70 leading-snug">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container max-w-3xl">
          {submitted ? (
            <div className="rounded-xl border border-secondary/40 bg-secondary/10 p-6 text-center">
              <CheckCircle2 className="h-10 w-10 text-secondary mx-auto mb-3" />
              <h2 className="font-display text-2xl font-bold mb-1">
                Chamado {submitted.protocol} registrado
              </h2>
              <p className="text-foreground/80 mb-3">
                {submitted.urgenciaLabel}
                {submitted.slaLabel ? ` — ${submitted.slaLabel}` : ""}.
                Continue no WhatsApp B2B com o protocolo já preenchido.
              </p>
              <p className="text-xs text-foreground/60 mb-5">
                Guarde seu protocolo <strong>{submitted.protocol}</strong>. Você pode acompanhar o
                status em{" "}
                <Link to={`/chamado/consulta?protocol=${submitted.protocol}`} className="underline text-primary">
                  /chamado/consulta
                </Link>{" "}
                informando o protocolo + o e-mail cadastrado.
              </p>
              {submitted.showWarrantyRecommendation && (
                <div className="text-left rounded-lg border border-primary/30 bg-primary/5 p-4 mb-5">
                  <div className="flex items-center gap-2 mb-1 text-primary font-semibold">
                    <ShieldCheck className="h-4 w-4" /> Recomendação de garantia
                  </div>
                  <p className="text-xs text-foreground/80 leading-snug">
                    Como você ainda não tem contrato de manutenção preventiva, a garantia estendida de 15 ou 30 anos
                    não se aplica. Para este escopo recomendamos as garantias padrão de{" "}
                    <strong>1, 3 ou 5 anos</strong> conforme o serviço.{" "}
                    <Link to="/garantias" className="underline text-primary">Veja a matriz de garantias.</Link>
                  </p>
                </div>
              )}
              <Button asChild variant="whatsapp" size="xl" className="gap-2">
                <a href={submitted.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" /> Continuar no WhatsApp B2B
                </a>
              </Button>
              <div className="mt-6 text-sm text-foreground/80">
                Ou explore outras opções:&nbsp;
                <Link to="/facilities" className="underline text-primary">Facilities</Link> ·{" "}
                <Link to="/facilities/cases" className="underline text-primary">Cases</Link> ·{" "}
                <Link to="/garantias" className="underline text-primary">Garantias</Link> ·{" "}
                <Link to="/chamado/consulta" className="underline text-primary">Consultar status</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-card" noValidate>
              <RequestIntentFields id="b2b-intent" value={intent} onChange={setIntent} />
              {/* Segmento */}
              <div>
                <Label className="text-base font-semibold">1. Qual é o seu perfil?</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  {(Object.keys(SEGMENT_LABEL) as B2BSegment[])
                    .filter((s) => s !== "lead_magnet_pmoc")
                    .map((s) => {
                    const Icon = SEG_ICON[s];
                    const active = segmento === s;
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setSegmento(s)}
                        className={`rounded-lg border p-3 text-left transition flex items-start gap-2 ${
                          active ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                        }`}
                      >
                        <Icon className={`h-4 w-4 mt-0.5 ${active ? "text-primary" : "text-foreground/60"}`} />
                        <span className="text-sm font-medium">{SEGMENT_LABEL[s]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Escopo */}
              <div>
                <Label className="text-base font-semibold">2. Categorias do escopo *</Label>
                <p className="text-xs text-foreground/80 mb-2">Selecione tudo que se aplica.</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {ESCOPOS.filter(e => !noEmergency || e !== "Plantão 24h emergencial").map((e) => {
                    const active = escopos.includes(e);
                    return (
                      <button
                        type="button"
                        key={e}
                        onClick={() => toggleEscopo(e)}
                        className={`rounded-md border text-xs px-3 py-2 text-left transition ${
                          active
                            ? "border-secondary bg-secondary/15 text-secondary-foreground font-medium"
                            : "border-border hover:border-secondary/50"
                        }`}
                      >
                        {e}
                      </button>
                    );
                  })}
                </div>
                {errors.escopos && <p className="text-xs text-destructive mt-1">{errors.escopos}</p>}
              </div>

              {/* Urgência */}
              <div>
                <Label htmlFor="b2b-deadline" className="text-base font-semibold">Em quanto tempo quer resolver?</Label>
                <Select value={urgencia} onValueChange={setUrgencia}>
                  <SelectTrigger id="b2b-deadline" className="mt-2"><SelectValue placeholder="Selecione o prazo" /></SelectTrigger>
                  <SelectContent>
                    {URGENCIAS.map((u) => (
                      <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {urgencia === RESOLUTION_DEADLINES[0] && <p className="mt-2 text-xs text-muted-foreground">{noEmergency ? `Em ${city}, somente com agendamento. Não atendemos emergência.` : FAST_DIAGNOSIS_NOTICE}</p>}
              </div>

              {/* Contrato preventivo */}
              <div>
                <Label className="text-base font-semibold">
                  4. Já tem contrato de manutenção preventiva ativo?
                </Label>
                <p className="text-xs text-foreground/80 mb-2">
                  Garantias estendidas de 15 e 30 anos exigem contrato preventivo. Sem ele,
                  recomendamos garantias de 1, 3 ou 5 anos.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { v: "sim", l: "Sim, tenho" },
                    { v: "nao", l: "Não tenho" },
                    { v: "nao_sei", l: "Não sei ainda" },
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.v}
                      onClick={() => setPreventivo(opt.v as "sim" | "nao" | "nao_sei")}
                      className={`rounded-md border text-xs px-3 py-2 transition ${
                        preventivo === opt.v
                          ? "border-primary bg-primary/10 text-primary font-semibold"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
                {preventivo === "nao" && (
                  <div className="mt-2 text-xs text-foreground/75 rounded-md border border-primary/30 bg-primary/5 p-2">
                    Sem contrato preventivo, vamos recomendar garantia de <strong>1, 3 ou 5 anos</strong>{" "}
                    para este escopo (conforme NBR 15575 e o tipo de serviço). Você poderá contratar a
                    manutenção preventiva depois para estender a garantia.
                  </div>
                )}
              </div>

              {/* Descrição */}
              <div>
                <Label htmlFor="mensagem" className="text-base font-semibold">5. Descreva o escopo *</Label>
                <Textarea
                  id="mensagem"
                  name="mensagem"
                  rows={5}
                  maxLength={2000}
                  placeholder="Ex: Condomínio residencial com 14 splits, vazamento na garagem, troca de 2 quadros elétricos e plantão 24h aos finais de semana."
                  defaultValue={initialMessage}
                  className="mt-2"
                  aria-invalid={!!errors.mensagem}
                />
                {errors.mensagem && <p className="text-xs text-destructive mt-1">{errors.mensagem}</p>}
              </div>

              {/* Identificação */}
              <div>
                <Label className="text-base font-semibold">6. Seus dados</Label>
                <div className="grid sm:grid-cols-2 gap-3 mt-2">
                  <div>
                    <Label htmlFor="nome" className="text-xs">Nome completo *</Label>
                    <Input id="nome" name="nome" required maxLength={120} aria-invalid={!!errors.nome} />
                    {errors.nome && <p className="text-xs text-destructive mt-1">{errors.nome}</p>}
                  </div>
                  <div>
                    <Label htmlFor="cargo" className="text-xs">Cargo</Label>
                    <Input id="cargo" name="cargo" placeholder="Síndico, gestora, diretor…" maxLength={80} />
                  </div>
                  <div>
                    <Label htmlFor="organizacao" className="text-xs">Organização</Label>
                    <Input id="organizacao" name="organizacao" maxLength={160} defaultValue={initialOrg} />
                  </div>
                  <div>
                    <Label htmlFor="cidade" className="text-xs">Cidade</Label>
                    <Input id="cidade" name="cidade" maxLength={80} value={city} onChange={e => { setCity(e.target.value); setNeighborhood(""); }} placeholder="Cidade do atendimento" />
                  </div>
                  <div><Label htmlFor="b2b-neighborhood">Bairro</Label><Input id="b2b-neighborhood" name="bairro" value={neighborhood} onChange={e => setNeighborhood(e.target.value)} maxLength={120} /><NeighborhoodSuggestions city={city} value={neighborhood} onChange={setNeighborhood} /></div>
                  <div>
                    <Label htmlFor="email" className="text-xs">E-mail *</Label>
                    <Input id="email" name="email" type="email" required maxLength={160} aria-invalid={!!errors.email} />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="telefone" className="text-xs">WhatsApp *</Label>
                    <Input id="telefone" name="telefone" required maxLength={20} placeholder="(41) 9 9999-9999" aria-invalid={!!errors.telefone} />
                    {errors.telefone && <p className="text-xs text-destructive mt-1">{errors.telefone}</p>}
                  </div>
                  <div>
                    <Label htmlFor="unidades" className="text-xs">Nº de unidades / itens</Label>
                    <Input id="unidades" name="unidades" type="number" min={1} max={5000} placeholder="Ex: 48" />
                  </div>
                </div>
              </div>

              {/* LGPD */}
              <div className="rounded-lg border border-border/60 bg-muted/30 p-3 flex items-start gap-3">
                <Checkbox id="lgpd_consent" name="lgpd_consent" required />
                <Label htmlFor="lgpd_consent" className="text-xs font-normal leading-snug">
                  Li e aceito os{" "}
                  <Link to="/termos-orcamento-pre-aprovado" className="underline text-primary">Termos e a Política de Privacidade (LGPD)</Link>
                  , autorizando o contato pelo WhatsApp/e-mail para tratativa deste chamado.
                </Label>
              </div>
              {errors.lgpd_consent && <p className="text-xs text-destructive">{errors.lgpd_consent}</p>}

              <Button type="submit" variant="hero" size="xl" disabled={loading} className="w-full gap-2">
                <MessageCircle className="h-5 w-5" />
                {loading ? "Abrindo chamado…" : "Abrir chamado e seguir no WhatsApp B2B"}
              </Button>

              <p className="text-[11px] text-foreground/60 text-center">
                Valor mínimo: <strong>R$ 99,99 por até 20 minutos</strong>. Garantias estendidas (15–30 anos)
                sujeitas a contrato de manutenção preventiva.
              </p>
            </form>
          )}
        </div>
      </section>
    </FacilitiesPageShell>
  );
};

export default B2BIntake;