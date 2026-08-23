import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

type Ev = {
  event: string;
  surface?: string;
  service?: string;
  city?: string;
  neighborhood?: string;
  address?: string;
  label?: string;
  page_path?: string;
  timestamp: number;
};

const MODAL_SURFACES = new Set([
  "quiz_submit",
  "global_intercept",
  "global_intercept_tel",
  "global_event",
  "hero",
  "float",
  "sticky_mobile",
  "modal",
]);
const PAGE_SURFACES = new Set(["orcamento_page", "orcamento_quiz"]);

type GeoOutcome = "gps" | "ip" | "manual" | "denied" | "unavailable";
const GEO_COLORS: Record<GeoOutcome, string> = {
  gps: "bg-emerald-500",
  ip: "bg-sky-500",
  manual: "bg-amber-500",
  denied: "bg-rose-500",
  unavailable: "bg-muted-foreground",
};
const GEO_LABELS: Record<GeoOutcome, string> = {
  gps: "GPS aceito",
  ip: "IP (fallback)",
  manual: "Preenchimento manual",
  denied: "GPS negado",
  unavailable: "GPS indisponível",
};
const classifyGeo = (label?: string): GeoOutcome | null => {
  if (!label) return null;
  if (label.startsWith("gps_accepted")) return "gps";
  if (label.startsWith("ip_used")) return "ip";
  if (label.startsWith("manual_")) return "manual";
  if (label.startsWith("gps_denied")) return "denied";
  if (label.startsWith("gps_unavailable")) return "unavailable";
  return null;
};

type Bucket = {
  opens: number;
  submits: number;
  whats: number;
  gpsConfirmed: number;
  addressConfirmed: number;
};
const emptyBucket = (): Bucket => ({
  opens: 0,
  submits: 0,
  whats: 0,
  gpsConfirmed: 0,
  addressConfirmed: 0,
});

const classify = (s?: string): "modal" | "page" | "other" => {
  if (!s) return "other";
  if (PAGE_SURFACES.has(s)) return "page";
  if (MODAL_SURFACES.has(s)) return "modal";
  return "other";
};

const loadEvents = (): Ev[] => {
  try {
    const raw = localStorage.getItem("mds_events");
    return raw ? (JSON.parse(raw) as Ev[]) : [];
  } catch {
    return [];
  }
};

const pct = (a: number, b: number) =>
  b > 0 ? `${((a / b) * 100).toFixed(1)}%` : "—";

const MetricRow = ({
  label,
  modal,
  page,
}: {
  label: string;
  modal: string | number;
  page: string | number;
}) => (
  <div className="grid grid-cols-3 gap-3 py-2 border-b border-border/40 text-sm">
    <div className="text-muted-foreground">{label}</div>
    <div className="font-semibold text-foreground">{modal}</div>
    <div className="font-semibold text-primary">{page}</div>
  </div>
);

const QuizVsModalPanel = () => {
  const [events, setEvents] = useState<Ev[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setEvents(loadEvents());
  }, [tick]);

  const { modal, page } = useMemo(() => {
    const m = emptyBucket();
    const p = emptyBucket();
    for (const e of events) {
      const target = classify(e.surface);
      if (target === "other") continue;
      const b = target === "modal" ? m : p;
      if (e.event === "whatsapp_quiz_open") b.opens += 1;
      else if (e.event === "whatsapp_quiz_submit") {
        b.submits += 1;
        if (e.address) b.addressConfirmed += 1;
        if (e.neighborhood) b.gpsConfirmed += 1;
      } else if (e.event === "whatsapp_click") b.whats += 1;
    }
    return { modal: m, page: p };
  }, [events]);

  const geo = useMemo(() => {
    const buckets = {
      orcamento: { gps: 0, ip: 0, manual: 0, denied: 0, unavailable: 0 } as Record<GeoOutcome, number>,
      other: { gps: 0, ip: 0, manual: 0, denied: 0, unavailable: 0 } as Record<GeoOutcome, number>,
    };
    for (const e of events) {
      if (e.event !== "location_outcome") continue;
      const out = classifyGeo(e.label);
      if (!out) continue;
      const k = e.surface === "orcamento_page" ? "orcamento" : "other";
      buckets[k][out] += 1;
    }
    const totalOrc = Object.values(buckets.orcamento).reduce((a, b) => a + b, 0);
    const totalOther = Object.values(buckets.other).reduce((a, b) => a + b, 0);
    return { ...buckets, totalOrc, totalOther };
  }, [events]);

  const total = events.length;

  const GeoBar = ({
    title,
    data,
    total,
  }: {
    title: string;
    data: Record<GeoOutcome, number>;
    total: number;
  }) => (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="text-xs text-muted-foreground">{total} eventos</span>
      </div>
      {total === 0 ? (
        <p className="text-xs text-muted-foreground italic">Sem eventos registrados ainda.</p>
      ) : (
        <>
          <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
            {(Object.keys(data) as GeoOutcome[]).map((k) =>
              data[k] > 0 ? (
                <div
                  key={k}
                  className={`${GEO_COLORS[k]} h-full transition-all`}
                  style={{ width: `${(data[k] / total) * 100}%` }}
                  title={`${GEO_LABELS[k]}: ${data[k]}`}
                />
              ) : null,
            )}
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            {(Object.keys(data) as GeoOutcome[]).map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span className={`inline-block h-2 w-2 rounded-full ${GEO_COLORS[k]}`} />
                <span className="text-muted-foreground">{GEO_LABELS[k]}</span>
                <span className="ml-auto font-medium text-foreground">
                  {data[k]} ({pct(data[k], total)})
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Quiz Modal vs Página — Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="container max-w-4xl py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold">Quiz: Modal vs Página</h1>
            <p className="text-sm text-muted-foreground">
              Comparativo de abertura, envio e conversão após GPS / endereço confirmado.
              Fonte: <code>localStorage.mds_events</code> ({total} eventos).
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setTick((t) => t + 1)}>
            <RefreshCw className="h-4 w-4 mr-2" /> Atualizar
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Funil comparativo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 pb-2 text-xs uppercase text-muted-foreground border-b">
              <div>Métrica</div>
              <div>WhatsAppQuizDialog (modal)</div>
              <div>OrcamentoQuiz (/orcamento)</div>
            </div>
            <MetricRow label="Aberturas (quiz_open)" modal={modal.opens} page={page.opens} />
            <MetricRow label="Envios (quiz_submit)" modal={modal.submits} page={page.submits} />
            <MetricRow
              label="Cliques WhatsApp atribuídos"
              modal={modal.whats}
              page={page.whats}
            />
            <MetricRow
              label="Taxa de envio (submit / open)"
              modal={pct(modal.submits, modal.opens)}
              page={pct(page.submits, page.opens)}
            />
            <MetricRow
              label="Envios com endereço confirmado"
              modal={`${modal.addressConfirmed} (${pct(modal.addressConfirmed, modal.submits)})`}
              page={`${page.addressConfirmed} (${pct(page.addressConfirmed, page.submits)})`}
            />
            <MetricRow
              label="Envios com bairro/GPS confirmado"
              modal={`${modal.gpsConfirmed} (${pct(modal.gpsConfirmed, modal.submits)})`}
              page={`${page.gpsConfirmed} (${pct(page.gpsConfirmed, page.submits)})`}
            />
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-base">Proporção de origem do endereço (quiz_geo_*)</CardTitle>
            <p className="text-xs text-muted-foreground">
              Como o cliente preencheu cidade/bairro: GPS aceito, fallback por IP, ou digitação
              manual. Quanto mais GPS/IP, menos atrito no funil.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <GeoBar
              title="OrcamentoQuiz (/orcamento)"
              data={geo.orcamento}
              total={geo.totalOrc}
            />
            <div className="border-t border-border/40" />
            <GeoBar
              title="Demais superfícies (modal, hero, banner)"
              data={geo.other}
              total={geo.totalOther}
            />
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground mt-4">
          Observação: dados são locais por dispositivo. Para visão global, cruzar
          com GA4 (eventos <code>whatsapp_quiz_open</code> e <code>whatsapp_quiz_submit</code>)
          filtrando por <code>surface</code>.
        </p>
      </div>
    </>
  );
};

export default QuizVsModalPanel;