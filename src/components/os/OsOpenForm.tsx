import RequestIntentFields from "@/components/RequestIntentFields";
import NeighborhoodSuggestions from "@/components/NeighborhoodSuggestions";
import { RESOLUTION_DEADLINES, FAST_DIAGNOSIS_NOTICE, normalizeIntent, requestIntentLine } from "@/lib/requestTiming";
import { getUserLocation, detectByIP } from "@/lib/userLocation";
import { cityHasNoEmergency } from "@/config/cityMinimums";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, Copy, Loader2, MessageCircle } from "lucide-react";
import { submitServiceOrder } from "@/lib/serviceOrder";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import OsRulesAccordion from "@/components/os/OsRulesAccordion";
import {
  LAB_MIN_VALUE,
  MODALITY_LABEL,
  OS_CATEGORIES,
  VISIT_FEE,
  buildOsWhatsAppMessage,
  getCategory,
  resolveModality,
  type OsCategoryId,
} from "@/lib/osFlow";
import { trackLeadSubmit, trackWhatsApp } from "@/lib/track";
import { uploadQuizMedia } from "@/lib/quizUpload";
import { invokeFunction } from "@/lib/invokeFunction";

const PHONE = "5541997452053";

const URGENCIES = RESOLUTION_DEADLINES;

const MAX_FILES = 6;
const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 25;

type OsMedia = { url: string; path?: string; name: string; type: string };


/**
 * Formulário único e enxuto de abertura de Ordem de Serviço.
 * Cobre todos os tipos de serviço, resolve a modalidade (visita x coleta)
 * e sintetiza a mensagem final do WhatsApp com o aceite dos termos.
 */
const OsOpenForm = () => {
  const [categoryId, setCategoryId] = useState<OsCategoryId>("informatica");
  const [item, setItem] = useState("");
  const [urgency, setUrgency] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [intent, setIntent] = useState("");
  const [city, setCity] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  useEffect(() => {
    let cancelled = false;
    void detectByIP().then(loc => { if (!cancelled && loc) { setCity(c => c || loc.city); setNeighborhood(n => n || loc.neighborhood || ""); } });
    return () => { cancelled = true; };
  }, []);
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [acceptRules, setAcceptRules] = useState(false);
  const [acceptValues, setAcceptValues] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ protocol: string; message: string } | null>(null);
  const [media, setMedia] = useState<OsMedia[]>([]);
  const [uploading, setUploading] = useState(false);


  const category = getCategory(categoryId);
  const modality = useMemo(() => resolveModality(categoryId, item), [categoryId, item]);

  const valid =
    !!normalizeIntent(intent) && !!urgency && city.trim().length >= 2 && neighborhood.trim().length >= 2 &&
    item.trim().length > 0 &&
    name.trim().length >= 3 &&
    whatsapp.replace(/\D/g, "").length >= 10 &&
    description.trim().length >= 15 &&
    acceptRules &&
    acceptValues;

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    const picked = Array.from(files).slice(0, MAX_FILES - media.length);
    setUploading(true);
    for (const file of picked) {
      const isVideo = file.type.startsWith("video/");
      const isImage = file.type.startsWith("image/");
      if (!isVideo && !isImage) {
        toast.error(`${file.name}: envie apenas fotos ou vídeos curtos.`);
        continue;
      }
      const limit = isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB;
      if (file.size > limit * 1024 * 1024) {
        toast.error(`${file.name}: limite de ${limit}MB por arquivo.`);
        continue;
      }
      try {
        const up = await uploadQuizMedia(file);
        setMedia((prev) => [...prev, { url: up.url, path: up.path, name: file.name, type: file.type }]);
      } catch (err) {
        console.error(err);
        toast.error(`Falha ao enviar ${file.name}.`);
      }
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || submitting) return;
    setSubmitting(true);
    try {
      const { protocol } = await submitServiceOrder({
        name,
        whatsapp,
        address: [address, neighborhood, city].filter(Boolean).join(" — "),
        description: `[${category.label} · ${item} · ${MODALITY_LABEL[modality]} · ${urgency}] ${requestIntentLine(intent)} | Bairro: ${neighborhood} | ${description}`,
        mediaRefs: media.map((m) => ({ url: m.url, path: m.path, name: m.name, type: m.type })),
        acceptedTerms: true,
        acceptedNoRefund: true,
      });
      const message = buildOsWhatsAppMessage({
        protocol,
        name,
        categoryId,
        item,
        modality,
        description: [requestIntentLine(intent), description].join("\n"),
        city: `${neighborhood}, ${city}`,
        address,
        urgency,
        mediaUrls: media.map((m) => m.url),
        route: typeof window !== "undefined" ? window.location.pathname : undefined,
        utm: typeof window !== "undefined" ? window.location.search.replace(/^\?/, "") : undefined,
      });
      setResult({ protocol, message });
      trackLeadSubmit({ label: `os_${categoryId}`, location: "ordem_de_servico", value: modality });
      void invokeFunction("notify-admin", {
        body: {
          type: "service_order",
          data: {
            protocol,
            servico: `${category.label} · ${item}`,
            modalidade: MODALITY_LABEL[modality],
            urgencia: urgency,
            cidade: city,
            bairro: neighborhood,
            descricao: [requestIntentLine(intent), `Bairro: ${neighborhood}`, description].join("\n").slice(0, 300),
            midias: media.length,
          },
        },
      }).catch(() => undefined);
    } catch (err) {
      console.error(err);
      toast.error("Não conseguimos registrar a OS agora. Tente novamente em instantes.");
    } finally {
      setSubmitting(false);
    }
  };


  if (result) {
    const waHref = `https://wa.me/${PHONE}?text=${encodeURIComponent(result.message)}`;
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <CheckCircle2 className="h-7 w-7 text-primary" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">Ordem de Serviço registrada</h2>
          <p className="mt-1 text-sm text-muted-foreground">Guarde seu protocolo — ele acompanha todo o atendimento.</p>
        </div>
        <p className="mx-auto inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-2 font-mono text-lg font-bold text-primary">
          {result.protocol}
          <button
            type="button"
            aria-label="Copiar protocolo"
            className="text-muted-foreground hover:text-primary"
            onClick={() => {
              void navigator.clipboard?.writeText(result.protocol);
              toast.success("Protocolo copiado.");
            }}
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
          </button>
        </p>
        <MediaRequiredNotice />
        <div data-no-quiz="true">
          <Button asChild size="lg" className="w-full">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp({ label: "os_confirmada", location: "ordem_de_servico" })}
            >
              <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
              Enviar OS e fotos pelo WhatsApp
            </a>
          </Button>
        </div>
        <details className="text-left">
          <summary className="cursor-pointer text-xs text-muted-foreground">Ver a mensagem que será enviada</summary>
          <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-lg bg-muted p-3 text-[11px] text-muted-foreground">
            {result.message}
          </pre>
        </details>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" aria-label="Abertura de Ordem de Serviço">
      <RequestIntentFields id="os-intent" value={intent} onChange={setIntent} />
      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-foreground">1. Qual serviço você precisa?</legend>
        <div className="flex flex-wrap gap-2">
          {OS_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={categoryId === c.id}
              onClick={() => {
                setCategoryId(c.id);
                setItem("");
              }}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                categoryId === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/50"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{category.hint}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="os-item">Item / especialidade</Label>
            <Select value={item} onValueChange={setItem}>
              <SelectTrigger id="os-item">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {category.items.map((i) => (
                  <SelectItem key={i} value={i}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="os-urgency">Em quanto tempo quer resolver?</Label>
            <Select value={urgency} onValueChange={setUrgency}>
              <SelectTrigger id="os-urgency">
                <SelectValue placeholder="Selecione o prazo" />
              </SelectTrigger>
              <SelectContent>
                {URGENCIES.map((u) => (
                  <SelectItem key={u} value={u}>
                    {u}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {urgency === RESOLUTION_DEADLINES[0] && <p className="text-xs text-muted-foreground">{cityHasNoEmergency(city) ? `Em ${city}, somente com agendamento. Não atendemos emergência.` : FAST_DIAGNOSIS_NOTICE}</p>}
        {item && (
          <p className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm text-foreground">
            Modalidade definida: <strong>{MODALITY_LABEL[modality]}</strong>{" "}
            {modality === "coleta"
              ? `— valor mínimo pré-aprovado de ${LAB_MIN_VALUE}, com valor inicial de ${VISIT_FEE} abatido do total.`
              : `— ${VISIT_FEE} pela visita, abatida do serviço se você fechar.`}
          </p>
        )}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-foreground">2. Seus dados</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="os-name">Nome completo</Label>
            <Input id="os-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="os-wpp">WhatsApp com DDD</Label>
            <Input
              id="os-wpp"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              inputMode="tel"
              maxLength={20}
              placeholder="(41) 99999-9999"
              autoComplete="tel"
            />
          </div>
          <div>
            <Label htmlFor="os-city">Cidade</Label>
            <Input id="os-city" value={city} onChange={(e) => { setCity(e.target.value); setNeighborhood(""); }} maxLength={120} placeholder="Cidade do atendimento" />
          </div>
          <div><Label htmlFor="os-neighborhood">Bairro</Label><Input id="os-neighborhood" value={neighborhood} onChange={e => setNeighborhood(e.target.value)} maxLength={120} /><NeighborhoodSuggestions city={city} value={neighborhood} onChange={setNeighborhood} /></div>
          <div>
            <Label htmlFor="os-address">Endereço (coleta ou visita)</Label>
            <Input id="os-address" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={200} placeholder="Rua, número, complemento" />
          </div>
        </div>
        <div>
          <Label htmlFor="os-desc">Descreva o problema</Label>
          <Textarea
            id="os-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            maxLength={2000}
            placeholder="Marca, modelo, o que acontece e desde quando."
          />
          <p className="mt-1 text-[11px] text-muted-foreground">Mínimo 15 caracteres.</p>
        </div>
        <MediaRequiredNotice />
        <div className="rounded-lg border border-dashed border-border p-3">
          <Label htmlFor="os-media" className="text-sm font-semibold">
            Anexar fotos e vídeos curtos do equipamento
          </Label>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Até {MAX_FILES} arquivos · fotos até {MAX_IMAGE_MB}MB · vídeos até {MAX_VIDEO_MB}MB. Os links entram
            automaticamente na mensagem do WhatsApp.
          </p>
          <input
            id="os-media"
            type="file"
            multiple
            accept="image/*,video/*"
            disabled={uploading || media.length >= MAX_FILES}
            onChange={(e) => {
              void handleFiles(e.target.files);
              e.target.value = "";
            }}
            className="mt-2 block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:text-primary-foreground"
          />
          {uploading && (
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> Enviando arquivos…
            </p>
          )}
          {media.length > 0 && (
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {media.map((m, i) => {
                const isImage = m.type?.startsWith("image/") || /\.(jpe?g|png|webp|heic|gif)$/i.test(m.name);
                return (
                  <li key={m.url} className="relative overflow-hidden rounded-md border border-border bg-muted">
                    <div className="flex aspect-square items-center justify-center">
                      {isImage ? (
                        <img src={m.url} alt={`Pré-visualização de ${m.name}`} className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <span className="p-2 text-center text-[10px] leading-tight text-muted-foreground">{m.name}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={`Remover ${m.name}`}
                      className="absolute right-1 top-1 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-medium text-destructive shadow"
                      onClick={() => setMedia((prev) => prev.filter((_, idx) => idx !== i))}
                    >
                      remover
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-foreground">3. Regras e aceite</legend>
        <OsRulesAccordion defaultOpen={modality === "coleta" ? "coleta" : "visita"} />
        <div className="flex items-start gap-2 rounded-lg border border-border p-3">
          <Checkbox id="os-accept-rules" checked={acceptRules} onCheckedChange={(v) => setAcceptRules(v === true)} />
          <Label htmlFor="os-accept-rules" className="text-sm leading-snug">
            Li e aceito as regras de {modality === "coleta" ? "coleta e laboratório" : "visita técnica"} descritas acima.
          </Label>
        </div>
        <div className="flex items-start gap-2 rounded-lg border border-border p-3">
          <Checkbox id="os-accept-values" checked={acceptValues} onCheckedChange={(v) => setAcceptValues(v === true)} />
          <Label htmlFor="os-accept-values" className="text-sm leading-snug">
            {modality === "coleta" ? (
              <>
                Estou ciente do valor mínimo pré-aprovado de <strong>{LAB_MIN_VALUE}</strong>, da taxa de cancelamento
                após 24h úteis da coleta e de que <strong>peças não estão inclusas</strong>.
              </>
            ) : (
              <>
                Estou ciente de que a visita técnica presencial custa <strong>{VISIT_FEE}</strong> (até 20 min),{" "}
                <strong>abatida 100%</strong> se eu fechar o serviço.
              </>
            )}
          </Label>
        </div>
      </fieldset>

      <Button type="submit" size="lg" className="w-full" disabled={!valid || submitting}>
        {submitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" /> : null}
        Gerar Ordem de Serviço
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Orçamento por WhatsApp é gratuito. O protocolo é gerado na hora e pode ser consultado a qualquer momento.
      </p>
    </form>
  );
};

export default OsOpenForm;
