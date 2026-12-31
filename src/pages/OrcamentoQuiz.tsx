import RequestIntentFields from "@/components/RequestIntentFields";
import { RESOLUTION_DEADLINES, FAST_DIAGNOSIS_NOTICE, normalizeIntent, requestIntentLine } from "@/lib/requestTiming";
import KitchenQuoteFields, { KitchenQuoteReview } from "@/components/KitchenQuoteFields";
import { newKitchenDraft, estimateKitchen, kitchenSummary } from "@/lib/kitchenQuote";
import { estimateInformatica, INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import { estimateInstallation } from "@/lib/installationQuote";
import InstallationQuoteFields, { InstallationQuoteReview } from "@/components/InstallationQuoteFields";
import { newInstallationDraft, validInstallationScope, draftEstimate, installationRequestDescription, installationSummary } from "@/lib/installationQuoteDraft";
import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
import { cityHasNoEmergency, cityMinimumCents, OUT_OF_HOURS_NOTICE } from "@/config/cityMinimums";
import { applyEffectiveMinimum, effectiveMinimumCents, QUICK_SERVICE_MINIMUM_CENTS } from "@/config/serviceMinimums";
import QuizPricingExtras, { newQuizExtras, tvMountSummary, benchSummary, electricalSummary } from "@/components/QuizPricingExtras";
import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Calculator, ChevronLeft, ChevronRight, MessageCircle, CalendarCheck, ShieldCheck, Loader2, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { trackEstimator, trackLeadSubmit, trackWhatsApp, trackQuizOpen, trackQuizSubmit, trackLocation } from "@/lib/track";
import { getUtms } from "@/lib/utm";
import { trackMetaLead, trackMetaPageView } from "@/lib/metaPixel";

/**
 * Origens de campanha aceitas via `?source=` (allowlist fechada).
 * Campanha marido de aluguel (28/12/2026), foco somente São José dos
 * Pinhais + Boqueirão/Hauer (Curitiba): cadastro no funil,
 * sem CTA de WhatsApp, `detected_source` próprio e evento Meta `Lead`
 * somente após o insert confirmado em `quiz_submissions`.
 * Condições: docs/operacao/marido-de-aluguel-precos-condicoes.md
 */
const CAMPAIGN_SOURCES = new Set(["campanha_marido_curitiba"]);

function readCampaignParams() {
  if (typeof window === "undefined") return { campaign: false, source: "" };
  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get("source") ?? "";
    return { campaign: CAMPAIGN_SOURCES.has(source), source };
  } catch {
    return { campaign: false, source: "" };
  }
}
import { detectByGPSDetailed, detectByIP, setUserLocation, getUserLocation, getGeoPermissionState } from "@/lib/userLocation";
import { BAIRROS_TOP } from "@/data/bairroServicos";
import { findCanonicalBairro } from "@/lib/bairroMatch";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import {
  getNeighborhoodHistory,
  getAddressLineHistory,
  suggestComplementFor,
  saveAddressEntry,
  getLastConfirmedAddress,
  setLastConfirmedAddress,
} from "@/lib/addressHistory";

const SITE = "https://www.mestredosservicos.com.br";
const PHONE = "5541997452053";

type Service = {
  slug: string;
  label: string;
  per20min: [number, number];
  durations: { value: string; label: string; units: number }[];
};

const SERVICES: Service[] = [
  { slug: "eletrica", label: "Elétrica", per20min: [149.99, 160], durations: defaultDurations() },
  { slug: "hidraulica", label: "Hidráulica", per20min: [99.99, 180], durations: defaultDurations() },
  { slug: "marido", label: "Marido de Aluguel", per20min: [99.99, 140], durations: defaultDurations() },
  { slug: "montagem", label: "Montagem de Móveis", per20min: [99.99, 150], durations: defaultDurations() },
  { slug: "informatica", label: "Informática / Redes", per20min: [99.99, 170], durations: defaultDurations() },
  { slug: "eletronicos", label: "Conserto de Eletrônicos", per20min: [120, 220], durations: defaultDurations() },
  { slug: "cftv", label: "CFTV (Câmeras)", per20min: [120, 200], durations: defaultDurations() },
  { slug: "ar", label: "Ar-condicionado", per20min: [180, 260], durations: defaultDurations() },
];

function defaultDurations() {
  return [
    { value: "20", label: "Pequeno reparo (até 20 min)", units: 1 },
    { value: "60", label: "Serviço médio (até 1 h)", units: 3 },
    { value: "120", label: "Mais complexo (até 2 h)", units: 6 },
    { value: "240", label: "Meio período (4 h)", units: 12 },
  ];
}

const URGENCIES = RESOLUTION_DEADLINES.map((label, i) => ({ value: label, label, multiplier: [1.15, 1.05, 1, 1][i] ?? 1 }));

const CITIES = ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Piraquara", "Araucária", "Campo Largo"];

const fmt = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

const STEP_LABELS = ["Serviço", "Local", "Tamanho", "Prazo", "Contato"];

const OrcamentoQuiz = () => {
  const [{ campaign: campaignMode, source: campaignSource }] = useState(readCampaignParams);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(0);
  const [intent, setIntent] = useState("");
  const [intentSeen, setIntentSeen] = useState(false);
  const [serviceSlug, setServiceSlug] = useState(campaignMode ? "marido" : SERVICES[0].slug);
  const [city, setCity] = useState("");
  const [bairro, setBairro] = useState("");
  const [duration, setDuration] = useState("20");
  const [kitchenKind, setKitchenKind] = useState("");
  const [kitchen, setKitchen] = useState(newKitchenDraft);
  const [tiMode, setTiMode] = useState<"avulso" | "pack2h">("avulso");
  const [installationDraft, setInstallationDraft] = useState(newInstallationDraft);
  const [installationNotes, setInstallationNotes] = useState("");
  const installationActive = serviceSlug === "marido";
  const installDescription = installationRequestDescription(installationDraft, installationNotes);
  const installSummary = installationSummary(installationDraft);
  const installQuote = draftEstimate(installationDraft);
  const installationReady = validInstallationScope(installationDraft) && installDescription.trim().length >= 5;
  const [urgency, setUrgency] = useState("");
  const [extras, setExtras] = useState(newQuizExtras);
  const noEmergency = cityHasNoEmergency(city);
  const urgencies = URGENCIES.map(u => noEmergency && u.value === RESOLUTION_DEADLINES[0] ? { ...u, multiplier: 1 } : u);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [loading, setLoading] = useState(false);
  const [endereco, setEndereco] = useState("");
  const [complemento, setComplemento] = useState("");
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [bairroSuggestions, setBairroSuggestions] = useState<string[]>([]);
  const [historyBairros, setHistoryBairros] = useState<string[]>([]);
  const [historyAddresses, setHistoryAddresses] = useState<string[]>([]);
  const [cityTouched, setCityTouched] = useState(false);
  const [bairroTouched, setBairroTouched] = useState(false);
  const [geoNotice, setGeoNotice] = useState<string>("");
  const bairroInputRef = useRef<HTMLInputElement | null>(null);
  const ipAutoFiredRef = useRef(false);

  // Recarrega sugestões do histórico local quando a cidade muda.
  useEffect(() => {
    setHistoryBairros(getNeighborhoodHistory(city));
    setHistoryAddresses(getAddressLineHistory(city));
  }, [city]);

  // Auto-preenche complemento quando a rua bate com uma já usada antes.
  useEffect(() => {
    if (!endereco.trim() || complemento.trim()) return;
    const sug = suggestComplementFor(endereco, city);
    if (sug) setComplemento(sug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endereco]);
  const navigate = useNavigate();

  // Marca abertura da página /orcamento como "quiz aberto" para comparar com o modal.
  useEffect(() => {
    trackQuizOpen({ surface: "orcamento_page" });
    trackMetaPageView();
  }, []);

  // Hidrata cidade/bairro a partir do localStorage (mantém escolha entre visitas).
  // Prioriza o último endereço *confirmado* (checkbox marcado em visita anterior).
  useEffect(() => {
    const last = getLastConfirmedAddress();
    const saved = getUserLocation();
    const cityCandidate = saved?.city || last?.city || "";
    const matched = CITIES.find((c) => c.toLowerCase() === cityCandidate.toLowerCase());
    if (matched) setCity(matched);
    const nb = saved?.neighborhood || (last?.city === cityCandidate ? last.neighborhood : undefined);
    if (nb) setBairro((b) => b || nb);
    if (matched) {
      setBairroSuggestions(
        BAIRROS_TOP.filter((b) => b.cidade === matched).slice(0, 6).map((b) => b.bairro),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-preenchimento silencioso ao entrar no Step 1:
  //   - se permissão de GPS já é "granted", dispara GPS sem ruído
  //   - se "denied", cai direto para IP com aviso discreto
  //   - se "prompt"/desconhecido, dispara IP em background (não chama GPS sem clique)
  // Nunca sobrescreve campos que o usuário já tocou.
  useEffect(() => {
    if (step !== 1 || ipAutoFiredRef.current) return;
    ipAutoFiredRef.current = true;
    let cancelled = false;

    (async () => {
      const saved = getUserLocation();
      if (saved?.city) return;
      const perm = await getGeoPermissionState();
      if (cancelled) return;

      const applyLoc = (loc: { city?: string; neighborhood?: string } | null, src: "gps" | "ip") => {
        if (!loc?.city) return;
        const matched = CITIES.find((c) => c.toLowerCase() === loc.city!.toLowerCase());
        if (matched && !cityTouched) setCity(matched);
        if (loc.neighborhood && !bairroTouched) setBairro((prev) => prev || loc.neighborhood!);
        if (matched) {
          setBairroSuggestions(
            BAIRROS_TOP.filter((b) => b.cidade === matched).slice(0, 6).map((b) => b.bairro),
          );
        }
        trackLocation(src === "gps" ? "gps_accepted" : "ip_used", {
          surface: "orcamento_page",
          city: matched || loc.city,
          neighborhood: loc.neighborhood,
        });
      };

      if (perm === "granted") {
        const { loc } = await detectByGPSDetailed();
        if (cancelled) return;
        if (loc) {
          applyLoc(loc, "gps");
          return;
        }
      }
      if (perm === "denied") {
        setGeoNotice("Permissão de localização bloqueada — usando localização aproximada por rede.");
        trackLocation("gps_denied", { surface: "orcamento_page" });
      }
      const ip = await detectByIP();
      if (cancelled) return;
      if (ip) applyLoc(ip, "ip");
    })();

    return () => { cancelled = true; };
  }, [step, cityTouched, bairroTouched]);

  // Validação cruzada cidade x bairro: se o que foi digitado pertence a outra cidade
  // do atendimento, sugere trocar (sem bloquear o envio — CDC-friendly).
  const crossCitySuggestion = useMemo(() => {
    const value = bairro.trim();
    if (value.length < 3) return null;
    const inSelected = findCanonicalBairro(
      value,
      BAIRROS_TOP.filter((b) => b.cidade === city).map((b) => b.bairro),
    );
    if (inSelected) return null;
    for (const c of CITIES) {
      if (c === city) continue;
      const list = BAIRROS_TOP.filter((b) => b.cidade === c).map((b) => b.bairro);
      const canon = findCanonicalBairro(value, list);
      if (canon) return { city: c, bairro: canon };
    }
    return null;
  }, [bairro, city]);

  // Persiste a escolha manual de cidade/bairro no localStorage para reaproveitamento global.
  useEffect(() => {
    if (!city) return;
    const trimmed = bairro.trim();
    setUserLocation({
      city,
      neighborhood: trimmed || undefined,
      source: "manual",
    });
  }, [city, bairro]);

  // Quando o usuário confirma o endereço, guarda como "último confirmado".
  useEffect(() => {
    if (!addressConfirmed) return;
    setLastConfirmedAddress({ city, neighborhood: bairro });
    trackLocation("manual_set", {
      surface: "orcamento_page",
      city,
      neighborhood: bairro,
      label: "address_confirmed",
    });
  }, [addressConfirmed, city, bairro]);

  const result = useMemo(() => {
    const svc = SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0];
    const dur = svc.durations.find((d) => d.value === duration) ?? svc.durations[0];
    const urg = urgencies.find((u) => u.value === urgency) ?? urgencies[0];
    // Piso efetivo = o maior entre os pisos aplicáveis (cidade, elétrica não-rápida).
    const floorCtx = { city, electricalNonQuick: svc.slug === "eletrica" && extras.electricalKind === "other" };
    const floorCents = effectiveMinimumCents(floorCtx);
    const withFloor = (reais: number) => applyEffectiveMinimum(Math.round(reais * 100), floorCtx) / 100;
    let min = withFloor(svc.per20min[0] * dur.units * urg.multiplier);
    let max = withFloor(svc.per20min[1] * dur.units * urg.multiplier);
    if (svc.slug === "informatica") {
      const cents = estimateInformatica(Number(duration), tiMode);
      min = max = cents === null ? 0 : cents / 100;
    }
    if (svc.slug === "montagem") {
      const kitchenQuote = kitchenKind === "modulada" ? estimateKitchen(kitchen) : null;
      const timeQuote = estimateInstallation({ mode: "time", minutes: Number(duration) });
      min = max = kitchenQuote?.status === "estimate" ? withFloor(kitchenQuote.cents / 100) : timeQuote.status === "estimate" ? withFloor(timeQuote.cents / 100) : 0;
    }
    const cityMin = cityMinimumCents(city);
    const minimumNotice = floorCents <= QUICK_SERVICE_MINIMUM_CENTS
      ? null
      : floorCents === cityMin
        ? `Em ${city} o mínimo é ${fmt(cityMin / 100)} para qualquer serviço, inclusive diagnóstico.${cityHasNoEmergency(city) ? ` Não atendemos emergência em ${city}: somente com agendamento.` : ""}`
        : `Serviço elétrico que não é chuveiro, tomada, interruptor ou lâmpada tem mínimo de ${fmt(floorCents / 100)} fora de emergência.`;
    const extraLine = svc.slug === "montagem" ? kitchenKind === "planejada" ? "Cozinha planejada: valor definido após avaliação do projeto; tabela de módulos não se aplica." : kitchenKind === "modulada" ? kitchenSummary(kitchen) : "" : svc.slug === "informatica" ? tiMode === "pack2h" ? INFORMATICA_PACKAGE_COPY : INFORMATICA_LOOSE_COPY : svc.slug === "marido" ? tvMountSummary(extras) : svc.slug === "eletronicos" ? benchSummary(extras) : svc.slug === "eletrica" ? electricalSummary(extras) : "";
    return { svc, dur, urg, min, max, minimumNotice, extraLine };
  }, [serviceSlug, duration, urgency, city, extras, kitchenKind, kitchen, tiMode]);

  const next = () => {
    if (!intentSeen) { if (!normalizeIntent(intent)) { toast.error("Escolha o objetivo do pedido."); return; } setIntentSeen(true); return; }
    if (step === 3 && !urgency) { toast.error("Selecione o prazo."); return; }
    if (step === 2 && kitchenKind === "modulada" && ["invalid", "manual"].includes(estimateKitchen(kitchen).status)) { toast.error("Revise a cozinha: até 2 portas por módulo térreo."); return; }
    if (step === 2 && serviceSlug === "informatica" && estimateInformatica(Number(duration), tiMode) === null) { toast.error("A sessão de informática é limitada a 2 horas."); return; }
    if (step === 2 && installationActive && !installationReady) { toast.error("Informe o escopo e quantidades/tempo válidos, ou escolha avaliação técnica."); return; }
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
  };
  const prev = () => { if (step === 0) setIntentSeen(false); else setStep(s => Math.max(s - 1, 0)); };

  const buildMessage = () => [
    requestIntentLine(intent),
    "Olá! Fiz uma solicitação pelo site.",
    `*Serviço:* ${result.svc.label}`,
    `*Cidade:* ${city}${bairro ? " — " + bairro : ""}`,
    endereco.trim() ? `*Endereço:* ${endereco.trim()}` : "",
    complemento.trim() ? `*Complemento/Referência:* ${complemento.trim()}` : "",
    installationActive ? `*Pedido:* ${installDescription}` : `*Tamanho estimado:* ${result.dur.label}`,
    installationActive ? (installSummary || "Valor do serviço a definir após avaliação técnica, antes da execução.") : `*Faixa estimada no site:* ${fmt(result.min)} – ${fmt(result.max)}`,
    result.extraLine ? `*Detalhe do pedido:* ${result.extraLine}` : "",
    result.minimumNotice ? `*Mínimo aplicável:* ${result.minimumNotice}` : "",
    `*Prazo para resolver:* ${result.urg.label}`,
    nome ? `*Nome:* ${nome}` : "",
    telefone ? `*WhatsApp:* ${telefone}` : "",
    campaignMode ? "Cadastro pela campanha marido de aluguel (foco São José dos Pinhais, Boqueirão e Hauer). Estimativa gratuita somente por escrito após triagem; visita abatida/incluída no serviço (mínimo R$ 99,99 até 20 min; total é o maior entre R$ 99,99 e o cálculo, sem somar visita por cima). Condições confirmadas por escrito antes da contratação." : installationActive ? "A estimativa por WhatsApp é gratuita. Se for necessária visita de diagnóstico, a política vigente se aplica; condições confirmadas antes da contratação." : "Política comercial: A estimativa por WhatsApp é gratuita. Visita técnica presencial = R$ 99,99 (até 20 min), abatidos integralmente do valor final se o serviço for aprovado. Confirmo a política de diagnóstico: cobrado apenas se eu cancelar ou não aprovar o serviço.",
    typeof window !== "undefined" ? `*Página de origem:* ${window.location.origin}${window.location.pathname}` : "",
  ].filter(Boolean).join("\n\n");

  const sendQuiz = async (cta: "whatsapp" | "agendar") => {
    if (!urgency) { setStep(3); toast.error("Selecione o prazo."); return; }
    if (!normalizeIntent(intent)) { setStep(0); setIntentSeen(false); toast.error("Escolha o objetivo do pedido."); return; }
    if (serviceSlug === "informatica" && estimateInformatica(Number(duration), tiMode) === null) { setStep(2); toast.error("A sessão de informática é limitada a 2 horas."); return; }
    if (serviceSlug === "montagem" && kitchenKind === "modulada" && ["invalid", "manual"].includes(estimateKitchen(kitchen).status)) { setStep(2); toast.error("Revise a cozinha."); return; }
    if (installationActive && !installationReady) { setStep(2); toast.error("Revise o pedido e a estimativa."); return; }
    if (nome.trim().length < 2 || telefone.replace(/\D/g, "").length < 10) {
      toast.error("Preencha nome e WhatsApp para continuar.");
      return;
    }
    if (cta === "whatsapp" || campaignMode) {
      if (!city) {
        toast.error("Selecione a cidade antes de enviar.");
        return;
      }
      if (bairro.trim().length < 2) {
        toast.error("Informe o bairro antes de enviar.");
        return;
      }
      if (endereco.trim().length < 5) {
        toast.error("Informe o endereço (rua e número) antes de enviar.");
        return;
      }
      if (!addressConfirmed) {
        toast.error("Confirme que o endereço está correto antes de enviar.");
        return;
      }
    }
    setLoading(true);
    const baseDesc = requestIntentLine(intent) + " | " + (installationActive
      ? `Quiz: ${result.svc.label} | ${city}${bairro ? " - " + bairro : ""} | ${installDescription} | ${installSummary || "Valor a definir após avaliação técnica"} | Prazo para resolver: ${result.urg.label}`
      : `Quiz: ${result.svc.label} | ${city}${bairro ? " - " + bairro : ""} | ${result.dur.label} | Prazo para resolver: ${result.urg.label} | Faixa: ${fmt(result.min)}–${fmt(result.max)}`);
    // UTMs: `quiz_submissions` não tem colunas próprias de UTM (migrations
    // conferidas em 28/12/2026). Interim sem quebrar o insert: anexar as
    // UTMs capturadas (URL atual + persistidas) à descrição, respeitando o
    // limite de 2000 caracteres da policy. Pendência: colunas próprias.
    const utmSuffix = (() => {
      try {
        const fromUrl = Object.fromEntries(new URLSearchParams(window.location.search));
        const merged: Record<string, unknown> = { ...getUtms(), ...fromUrl };
        const parts = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"]
          .filter((k) => typeof merged[k] === "string" && merged[k])
          .map((k) => `${k}=${String(merged[k]).slice(0, 120)}`);
        return parts.length ? ` | ${parts.join(" ")}` : "";
      } catch {
        return "";
      }
    })();
    const desc = `Página de origem: ${window.location.origin}${window.location.pathname} | ${baseDesc} | ${result.extraLine}${utmSuffix}`.slice(0, 2000);
    const { error } = await supabase.from("quiz_submissions").insert({
      nome,
      telefone,
      servico: result.svc.label,
      urgencia: result.urg.value,
      cidade: city,
      bairro: bairro || null,
      endereco: [endereco.trim(), complemento.trim()].filter(Boolean).join(" — ") || null,
      descricao: desc,
      detected_source: campaignMode ? campaignSource : "orcamento_quiz",
    });
    setLoading(false);
    if (error) {
      toast.error("Não foi possível enviar agora. Tente novamente.");
      return;
    }
    if (!installationActive) trackEstimator({ category: result.svc.label, label: result.dur.label, value: Math.round(result.min) });
    else if (installQuote?.status === "estimate") trackEstimator({ category: result.svc.label, label: installQuote.mode, value: Math.round(installQuote.cents / 100) });
    trackLeadSubmit({ surface: campaignMode ? campaignSource : "orcamento_quiz", service: result.svc.label, city });
    // Conversão Meta somente após insert confirmado (sem ID = no-op).
    trackMetaLead({ content_name: result.svc.label, content_category: campaignMode ? campaignSource : "orcamento_quiz" });
    trackQuizSubmit({
      surface: "orcamento_page",
      service: result.svc.label,
      city,
      neighborhood: bairro,
      address: endereco,
    });
    // Persiste no histórico local para alimentar o datalist nas próximas visitas.
    saveAddressEntry({
      city,
      neighborhood: bairro,
      address: endereco,
      complement: complemento,
    });
    if (campaignMode) {
      setSubmitted(true);
      toast.success("Cadastro recebido! Retornamos por escrito após a triagem.");
    } else if (cta === "whatsapp") {
      trackWhatsApp({ surface: "orcamento_quiz", service: result.svc.label, city });
      const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(buildMessage())}`;
      if (installationActive) window.location.assign(waUrl);
      else window.open(waUrl, "_blank", "noopener");
      toast.success("Estimativa enviada! Continuamos no WhatsApp.");
    } else {
      toast.success("Estimativa salva! Vamos agendar seu diagnóstico.");
      navigate(
        `/agendar-diagnostico?servico=${encodeURIComponent(result.svc.label)}&cidade=${encodeURIComponent(city)}&bairro=${encodeURIComponent(bairro)}`,
      );
    }
  };

  const canonical = `${SITE}/orcamento-quiz`;

  return (
    <>
      <Helmet>
        <title>Calcular valor estimado | Mestre dos Serviços — Curitiba e SJP</title>
        <meta
          name="description"
          content="Responda as perguntas e receba uma estimativa de elétrica, hidráulica, marido de aluguel, informática e mais em Curitiba e Região Metropolitana. Valor confirmado por escrito após triagem; condições confirmadas antes da contratação."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Calcular valor estimado — Mestre dos Serviços" />
        <meta property="og:description" content="Estimativa imediata por categoria, bairro e urgência. Curitiba e SJP." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header hideWhatsAppCtas={campaignMode} funnelHref="/orcamento-quiz?servico=marido-de-aluguel&cidade=S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais&source=campanha_marido_curitiba" />
        <main id="main-content" className="flex-1 container py-10">
          <header className="max-w-2xl mx-auto text-center mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
              <Calculator className="h-3.5 w-3.5" /> Calculadora de serviços
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Quanto deve custar o seu serviço?
            </h1>
            <p className="text-muted-foreground mt-2 text-sm md:text-base">
              {campaignMode
                ? "Campanha com foco em São José dos Pinhais e nos bairros Boqueirão e Hauer (Curitiba). Cadastre o serviço com fotos e detalhes: a estimativa é gratuita somente por escrito, após a triagem. Mínimo/visita R$ 99,99 até 20 minutos, material à parte."
                : "Conte o que precisa e confira uma estimativa antes de falar com o atendimento."}
            </p>
          </header>

          <div className="max-w-2xl mx-auto mb-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
              <span>Etapa {intentSeen ? step + 2 : 1} de {STEP_LABELS.length + 1} — {intentSeen ? STEP_LABELS[step] : "Objetivo"}</span>
              <span>{Math.round(((intentSeen ? step + 2 : 1) / (STEP_LABELS.length + 1)) * 100)}%</span>
            </div>
            <Progress value={((intentSeen ? step + 2 : 1) / (STEP_LABELS.length + 1)) * 100} className="h-2" />
          </div>

          <Card className="max-w-2xl mx-auto p-5 md:p-7">
            <MediaRequiredNotice step="orcamento" compact className="mb-5" />
            {!intentSeen && <RequestIntentFields id="online-intent" value={intent} onChange={setIntent} />}
            {intentSeen && step === 0 && (
              <section>
                <h2 className="font-display text-xl font-bold mb-3">Que tipo de serviço você precisa?</h2>
                <div className="grid sm:grid-cols-2 gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => { if (s.slug !== serviceSlug) { setInstallationDraft(newInstallationDraft()); setInstallationNotes(""); } setServiceSlug(s.slug); next(); }}
                      className={`text-left rounded-lg border p-3 transition hover:border-primary hover:bg-primary/5 ${serviceSlug === s.slug ? "border-primary bg-primary/5" : "border-border"}`}
                    >
                      <div className="font-semibold text-sm">{s.label}</div>
                      <div className="text-[11px] text-muted-foreground">{s.slug === "marido" ? INSTALLATION_PRICE_COPY : `a partir de ${fmt(s.per20min[0])}`}</div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {intentSeen && step === 1 && (
              <section className="space-y-4">
                <h2 className="font-display text-xl font-bold">Onde será o atendimento?</h2>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={geoLoading}
                  aria-busy={geoLoading}
                  onClick={async () => {
                    setGeoLoading(true);
                    setGeoNotice("");
                    trackLocation("gps_accepted", { surface: "orcamento_page", label: "attempt" });
                    try {
                      const { loc: gps, error } = await detectByGPSDetailed();
                      if (!gps) {
                        if (error === "denied") {
                          trackLocation("gps_denied", { surface: "orcamento_page" });
                          setGeoNotice("Permissão de localização bloqueada — usando rede.");
                        } else if (error === "timeout" || error === "unavailable" || error === "unsupported") {
                          trackLocation("gps_unavailable", { surface: "orcamento_page", label: error });
                          setGeoNotice("GPS indisponível — usando localização aproximada por rede.");
                        }
                      }
                      const loc = gps || (await detectByIP());
                      if (!loc?.city) {
                        toast.error("Não consegui detectar sua localização. Selecione cidade e bairro abaixo.");
                        return;
                      }
                      const matched = CITIES.find(
                        (c) => c.toLowerCase() === loc.city.toLowerCase(),
                      );
                      if (matched) setCity(matched);
                      if (loc.neighborhood) setBairro(loc.neighborhood);
                      const sugs = BAIRROS_TOP
                        .filter((b) => b.cidade === (matched || city))
                        .slice(0, 6)
                        .map((b) => b.bairro);
                      setBairroSuggestions(sugs);
                      if (gps) {
                        trackLocation("gps_accepted", { surface: "orcamento_page", city: matched || loc.city, neighborhood: loc.neighborhood });
                      } else {
                        trackLocation("ip_used", { surface: "orcamento_page", city: matched || loc.city });
                      }
                      // Foca o bairro se ainda estiver vazio
                      if (!loc.neighborhood) {
                        setTimeout(() => bairroInputRef.current?.focus(), 100);
                      }
                      toast.success(
                        `Localização: ${matched || loc.city}${loc.neighborhood ? " — " + loc.neighborhood : ""}`,
                      );
                    } catch {
                      toast.error("Falha ao detectar localização.");
                    } finally {
                      setGeoLoading(false);
                    }
                  }}
                  className="gap-2"
                >
                  {geoLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                  {geoLoading ? "Detectando..." : "Usar minha localização"}
                </Button>
                <p className="text-[11px] text-muted-foreground -mt-2">
                  Sem GPS? Sem problema — escolha a cidade e o bairro manualmente que a estimativa segue normal.
                </p>
                <div aria-live="polite" className="sr-only">{geoNotice}</div>
                {geoNotice && (
                  <p className="text-[11px] text-muted-foreground -mt-3">{geoNotice}</p>
                )}
                <div className="space-y-1">
                  <Label htmlFor="online-city">Cidade</Label>
                  <Select value={city} onValueChange={(v) => { setCity(v); setBairro(""); setCityTouched(true); setAddressConfirmed(false); setBairroSuggestions(BAIRROS_TOP.filter((b) => b.cidade === v).slice(0, 6).map((b) => b.bairro)); }}>
                    <SelectTrigger id="online-city"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="online-neighborhood">Bairro</Label>
                  <Input
                    id="online-neighborhood"
                    ref={bairroInputRef}
                    list="orc-bairros-history"
                    value={bairro}
                    onChange={(e) => { setBairro(e.target.value); setBairroTouched(true); setAddressConfirmed(false); }}
                    maxLength={80}
                    placeholder="Ex.: Batel, Afonso Pena, Centro…"
                  />
                  <datalist id="orc-bairros-history">
                    {Array.from(new Set([...historyBairros, ...bairroSuggestions])).map((b) => (
                      <option key={b} value={b} />
                    ))}
                  </datalist>
                  {crossCitySuggestion && (
                    <button
                      type="button"
                      onClick={() => {
                        setCity(crossCitySuggestion.city);
                        setBairro(crossCitySuggestion.bairro);
                        setCityTouched(true);
                        setBairroTouched(true);
                        setAddressConfirmed(false);
                        trackLocation("manual_corrected", {
                          surface: "orcamento_page",
                          city: crossCitySuggestion.city,
                          neighborhood: crossCitySuggestion.bairro,
                          label: "cross_city_suggestion",
                        });
                      }}
                      className="text-[11px] rounded-full px-2.5 py-1 border border-amber-500/60 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 hover:border-amber-600 mt-1.5"
                    >
                      Esse bairro fica em <strong>{crossCitySuggestion.city}</strong> — trocar?
                    </button>
                  )}
                  {bairroSuggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                       {bairroSuggestions.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => { setBairro(b); setBairroTouched(true); setAddressConfirmed(false); }}
                          className={`text-[11px] rounded-full px-2.5 py-1 border transition-colors ${
                            bairro === b
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-card text-muted-foreground border-border hover:border-primary"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="online-address">Endereço</Label>
                  <Input
                    id="online-address"
                    list="orc-enderecos-history"
                    value={endereco}
                    onChange={(e) => { setEndereco(e.target.value); setAddressConfirmed(false); }}
                    maxLength={200}
                    placeholder="Rua, número"
                  />
                  <datalist id="orc-enderecos-history">
                    {historyAddresses.map((a) => (
                      <option key={a} value={a} />
                    ))}
                  </datalist>
                </div>
                {endereco.trim().length > 0 && (
                  <>
                  <div className="space-y-1">
                    <Label>Complemento / Referência (opcional)</Label>
                    <Input
                      value={complemento}
                      onChange={(e) => { setComplemento(e.target.value); setAddressConfirmed(false); }}
                      maxLength={120}
                      placeholder="Apto, bloco, ponto de referência…"
                    />
                  </div>
                  <label
                    htmlFor="orc-addr-confirm"
                    className={`mt-2 rounded-md border px-3 py-2.5 flex items-center gap-3 text-xs cursor-pointer select-none transition-colors ${
                      addressConfirmed
                        ? "border-green-600 bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-100"
                        : "border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100"
                    }`}
                  >
                    <Checkbox
                      id="orc-addr-confirm"
                      checked={addressConfirmed}
                      onCheckedChange={(v) => setAddressConfirmed(!!v)}
                      className="h-5 w-5 border-2 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 data-[state=checked]:text-white"
                    />
                    <span className="flex-1 leading-snug font-medium">
                      Confirmo que cidade, bairro e endereço estão corretos.
                    </span>
                  </label>
                  </>
                )}
              </section>
            )}

            {intentSeen && step === 2 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold">Qual o tamanho do serviço?</h2>
                {installationActive ? <>
                  <InstallationQuoteFields value={installationDraft} onChange={setInstallationDraft} />
                  <Label htmlFor="installation-notes">{installationDraft.mode === "holes" && installDescription ? "Detalhes adicionais (opcional)" : "O que precisa realizar?"}</Label>
                  <textarea id="installation-notes" value={installationNotes} onChange={(e) => setInstallationNotes(e.target.value)} rows={3} maxLength={1000} className="w-full rounded-md border border-input bg-background p-2 text-sm" />
                  <QuizPricingExtras service={serviceSlug} value={extras} onChange={setExtras} />
                </> : <>
                {serviceSlug === "montagem" && <><Label htmlFor="quiz-kitchen-kind">Tipo de montagem</Label><select id="quiz-kitchen-kind" value={kitchenKind} onChange={e => setKitchenKind(e.target.value)} className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-base"><option value="">Outro móvel (por tempo)</option><option value="modulada">Cozinha modulada</option><option value="planejada">Cozinha planejada (por projeto)</option></select>{kitchenKind === "modulada" && <KitchenQuoteFields value={kitchen} onChange={setKitchen} />}{kitchenKind === "planejada" && <p>Valor definido após análise das fotos e do projeto.</p>}</>}
                {serviceSlug === "informatica" && <><Label htmlFor="ti-mode">Modalidade de informática</Label><select id="ti-mode" value={tiMode} onChange={e => setTiMode(e.target.value === "pack2h" ? "pack2h" : "avulso")} className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-base"><option value="avulso">Avulso por fração de 20 min</option><option value="pack2h">Pacote previamente combinado até 2h</option></select><p className="text-sm">{tiMode === "pack2h" ? INFORMATICA_PACKAGE_COPY : INFORMATICA_LOOSE_COPY}</p></>}
                <QuizPricingExtras service={serviceSlug} value={extras} onChange={setExtras} />
                <p className="text-xs text-muted-foreground">Estimativa baseada na duração média de atendimento.</p>
                <RadioGroup value={duration} onValueChange={setDuration} className="space-y-2">
                  {result.svc.durations.filter(d => serviceSlug !== "informatica" || Number(d.value) <= 120).map((d) => (
                    <Label
                      key={d.value}
                      htmlFor={`dur-${d.value}`}
                      className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/40"
                    >
                      <RadioGroupItem id={`dur-${d.value}`} value={d.value} />
                      <span className="text-sm">{d.label}</span>
                    </Label>
                  ))}
                </RadioGroup>
                </>}
              </section>
            )}

            {intentSeen && step === 3 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold">Em quanto tempo quer resolver?</h2>
                <RadioGroup value={urgency} onValueChange={setUrgency} className="space-y-2">
                  {urgencies.map((u) => (
                    <Label key={u.value} htmlFor={`urg-${u.value}`} className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/40">
                      <RadioGroupItem id={`urg-${u.value}`} value={u.value} aria-label={u.label} />
                      <div>
                        <div className="text-sm font-medium">{u.label}</div>
                        {!installationActive && u.multiplier > 1 && (
                          <div className="text-[11px] text-amber-700 dark:text-amber-300">+{Math.round((u.multiplier - 1) * 100)}% por urgência</div>
                        )}
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
                {urgency === RESOLUTION_DEADLINES[0] && !noEmergency && <p className="text-xs text-muted-foreground">{FAST_DIAGNOSIS_NOTICE}</p>}
                {noEmergency && <p className="text-xs font-medium text-amber-800 dark:text-amber-200">Não atendemos emergência em {city}: somente com agendamento, conforme disponibilidade.</p>}
                <p className="text-xs text-muted-foreground">{OUT_OF_HOURS_NOTICE} Domingos e feriados contam como fora do horário.</p>
              </section>
            )}

            {intentSeen && step === 4 && (
              <section className="space-y-4">
                {installationActive ? <>
                  <InstallationQuoteReview value={installationDraft} />
                  <p className="text-sm break-words"><strong>Pedido:</strong> {installDescription}</p>
                  {!installSummary && <p className="text-sm">Valor do serviço a definir após avaliação técnica, antes da contratação.</p>}
                  {result.extraLine && <p className="text-sm break-words">{result.extraLine}</p>}
                  {result.minimumNotice && <p className="text-sm font-medium text-amber-800 dark:text-amber-200">{result.minimumNotice}</p>}
                  <Button variant="outline" onClick={() => setStep(2)}>Editar pedido e estimativa</Button>
                </> : <div className="rounded-lg border border-primary/40 bg-primary/5 p-4 text-center">
                  <div className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">Faixa estimada</div>
                  <div className="font-display text-3xl font-bold text-primary tabular-nums mt-1">
                    {kitchenKind === "planejada" && serviceSlug === "montagem" ? "Valor definido após avaliação do projeto" : <>{fmt(result.min).split(",")[0]}<span className="text-base">,{fmt(result.min).split(",")[1]}</span>{result.max !== result.min && <> <span className="text-muted-foreground text-base font-normal">a</span> {fmt(result.max).split(",")[0]}<span className="text-base">,{fmt(result.max).split(",")[1]}</span></>}</>}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1.5">
                    {result.svc.label} · {city}{bairro ? " — " + bairro : ""} · {result.dur.label} · {result.urg.label}
                  </div>
                  {result.extraLine && <p className="text-[12px] text-foreground mt-2 break-words">{result.extraLine}</p>}
                  {result.minimumNotice && (
                    <p className="text-[11px] font-medium text-amber-800 dark:text-amber-200 mt-2">{result.minimumNotice}</p>
                  )}
                </div>}

                <div className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-[12px] text-amber-900 dark:text-amber-200 flex gap-2">
                  <ShieldCheck className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  {campaignMode ? (
                    <span><strong>Mínimo/visita R$ 99,99 até 20 min:</strong> visita abatida/incluída no serviço — total é o maior entre R$ 99,99 e o cálculo (1 furo só = R$ 99,99 total). Estimativa gratuita somente por escrito após este cadastro e triagem; valor final fechado por escrito antes da execução.</span>
                  ) : (
                    <span><strong>Diagnóstico R$ 99,99:</strong> cobrado apenas se você cancelar a visita ou não aprovar o serviço. Aprovou? Abatido do total.</span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Nome *</Label>
                    <Input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={120} required />
                  </div>
                  <div className="space-y-1">
                    <Label>{campaignMode ? "Telefone para contato por escrito *" : "WhatsApp *"}</Label>
                    <Input value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(41) 99999-9999" inputMode="tel" maxLength={20} required />
                  </div>
                </div>

                {campaignMode && submitted ? (
                  <div className="rounded-lg border border-green-600/40 bg-green-50 dark:bg-green-950/30 p-4 text-center text-sm" role="status">
                    <strong>Cadastro recebido.</strong> Retornamos por escrito após a triagem,
                    com estimativa e condições confirmadas antes de qualquer execução.
                  </div>
                ) : (
                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  {campaignMode ? (
                    <Button variant="hero" size="lg" disabled={loading} onClick={() => sendQuiz("agendar")} className="flex-1">
                      {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <CalendarCheck className="h-4 w-4 mr-2" />}
                      Enviar pedido para avaliação
                    </Button>
                  ) : (
                    <>
                      <Button variant="hero" size="lg" disabled={loading} onClick={() => sendQuiz("whatsapp")} className="flex-1">
                        {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <MessageCircle className="h-4 w-4 mr-2" />}
                        Falar no WhatsApp
                      </Button>
                      {!installationActive && <Button variant="outline" size="lg" disabled={loading} onClick={() => sendQuiz("agendar")} className="flex-1">
                        <CalendarCheck className="h-4 w-4 mr-2" /> Agendar diagnóstico
                      </Button>}
                    </>
                  )}
                </div>
                )}

                <p className="text-[11px] text-muted-foreground text-center">
                  Ao continuar você concorda com a <Link to="/termos-orcamento-pre-aprovado" className="underline">política de diagnóstico</Link>.
                </p>
              </section>
            )}

            {step < 4 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <Button variant="ghost" onClick={prev} disabled={step === 0 && !intentSeen}>
                  <ChevronLeft className="h-4 w-4 mr-1" /> Voltar
                </Button>
                <Button onClick={next} variant="default">
                  Avançar <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </Card>
        </main>
        <Footer hideWhatsAppCtas={campaignMode} funnelHref="/orcamento-quiz?servico=marido-de-aluguel&cidade=S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais&source=campanha_marido_curitiba" />
        {!campaignMode && <WhatsAppFloat />}
      </div>
    </>
  );
};

export default OrcamentoQuiz;