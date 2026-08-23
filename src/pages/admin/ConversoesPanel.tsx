import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Download, Trash2, RefreshCw } from "lucide-react";

type Ev = {
  event: string;
  event_category?: string;
  event_label?: string;
  city?: string;
  neighborhood?: string;
  address?: string;
  service?: string;
  surface?: string;
  placement?: string;
  equipment_type?: string;
  page_path?: string;
  timestamp: number;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  gclid?: string;
  referrer?: string;
};

const COVERED = new Set([
  "curitiba",
  "são josé dos pinhais",
  "sao jose dos pinhais",
  "pinhais",
  "colombo",
  "araucária",
  "araucaria",
  "campo largo",
]);

const norm = (s?: string) => (s || "").trim().toLowerCase();
const isCovered = (city?: string) => COVERED.has(norm(city));

const loadEvents = (): Ev[] => {
  try {
    const raw = localStorage.getItem("mds_events");
    if (!raw) return [];
    return JSON.parse(raw) as Ev[];
  } catch {
    return [];
  }
};

const groupBy = (events: Ev[], key: (e: Ev) => string) => {
  const map = new Map<string, number>();
  for (const e of events) {
    const k = key(e) || "(não informado)";
    map.set(k, (map.get(k) || 0) + 1);
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
};

const Bar = ({ value, max }: { value: number; max: number }) => (
  <div className="h-2 bg-muted rounded overflow-hidden">
    <div
      className="h-full bg-primary"
      style={{ width: `${max ? (value / max) * 100 : 0}%` }}
    />
  </div>
);

const Table = ({
  rows,
  headLabel,
}: {
  rows: [string, number][];
  headLabel: string;
}) => {
  const max = rows[0]?.[1] || 0;
  const total = rows.reduce((s, [, v]) => s + v, 0);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{headLabel}</span>
        <span>Total: {total}</span>
      </div>
      {rows.length === 0 && (
        <p className="text-sm text-muted-foreground py-4 text-center">
          Sem dados ainda. Eventos aparecerão conforme os usuários interagirem.
        </p>
      )}
      {rows.map(([label, value]) => (
        <div key={label} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="font-medium">{label}</span>
            <span className="tabular-nums text-muted-foreground">{value}</span>
          </div>
          <Bar value={value} max={max} />
        </div>
      ))}
    </div>
  );
};

const ConversoesPanel = () => {
  const [events, setEvents] = useState<Ev[]>([]);
  const [tick, setTick] = useState(0);
  const [period, setPeriod] = useState<"7" | "30" | "90" | "all" | "custom">("30");
  const [customFrom, setCustomFrom] = useState<string>("");
  const [customTo, setCustomTo] = useState<string>("");

  useEffect(() => {
    setEvents(loadEvents());
  }, [tick]);

  const { fromTs, toTs } = useMemo(() => {
    const now = Date.now();
    if (period === "all") return { fromTs: 0, toTs: now };
    if (period === "custom") {
      const f = customFrom ? new Date(customFrom).getTime() : 0;
      const t = customTo ? new Date(customTo).getTime() + 86_399_999 : now;
      return { fromTs: f, toTs: t };
    }
    const days = Number(period);
    return { fromTs: now - days * 86_400_000, toTs: now };
  }, [period, customFrom, customTo]);

  const filteredAll = useMemo(
    () => events.filter((e) => e.timestamp >= fromTs && e.timestamp <= toTs),
    [events, fromTs, toTs],
  );

  const wa = useMemo(
    () =>
      filteredAll.filter((e) =>
        ["whatsapp_click", "whatsapp_quiz_open", "whatsapp_quiz_submit"].includes(
          e.event,
        ),
      ),
    [filteredAll],
  );

  const opens = wa.filter((e) => e.event === "whatsapp_quiz_open");
  const submits = wa.filter((e) => e.event === "whatsapp_quiz_submit");

  const byService = groupBy(wa, (e) => e.service || "");
  const opensByService = groupBy(opens, (e) => e.service || "");
  const submitsByService = groupBy(submits, (e) => e.service || "");
  const clicksByService = groupBy(
    wa.filter((e) => e.event === "whatsapp_click"),
    (e) => e.service || "",
  );
  const byCity = groupBy(wa, (e) => e.city || "");
  const byNeighborhood = groupBy(
    wa.filter((e) => e.neighborhood),
    (e) => `${e.neighborhood} — ${e.city || "?"}`
  );

  const byRoute = groupBy(wa, (e) => e.page_path || "");
  const opensByRoute = groupBy(opens, (e) => e.page_path || "");
  const submitsByRoute = groupBy(submits, (e) => e.page_path || "");

  // Origem do clique (tel: vs wa.me vs float vs CTA, etc.) — usa o campo `surface`.
  const SURFACE_LABELS: Record<string, string> = {
    global_intercept: "Link WhatsApp (wa.me)",
    global_intercept_tel: "Botão Telefone (tel:)",
    global_event: "Programático (CTA app)",
    float: "Botão flutuante",
    cta_button: "CTA padrão (página)",
    hero: "Hero (topo)",
    exit_intent: "Exit intent (popup saída)",
    orcamento_quiz: "Página /orcamento-quiz",
  };
  const labelSurface = (s: string) => SURFACE_LABELS[s] || s;
  const opensBySurface = groupBy(opens, (e) => labelSurface(e.surface || "(sem origem)"));
  const submitsBySurface = groupBy(submits, (e) => labelSurface(e.surface || "(sem origem)"));
  const byEquipment = groupBy(wa, (e) => e.equipment_type || "");
  const opensByEquipment = groupBy(opens, (e) => e.equipment_type || "");
  const submitsByEquipment = groupBy(submits, (e) => e.equipment_type || "");
  const byPlacement = groupBy(wa, (e) => e.placement || "");
  const opensByPlacement = groupBy(opens, (e) => e.placement || "");
  const submitsByPlacement = groupBy(submits, (e) => e.placement || "");

  // ---- Campanhas (UTMs reais preservados da URL de entrada) ----
  const utmLabel = (e: Ev) =>
    e.utm_source || e.gclid
      ? `${e.utm_source || (e.gclid ? "google-ads" : "?")} / ${e.utm_medium || "(sem medium)"}`
      : "(direto / sem UTM)";
  const bySource = groupBy(wa, utmLabel);
  const byCampaign = groupBy(wa, (e) => e.utm_campaign || "(sem campanha)");
  const byReferrer = groupBy(
    wa.filter((e) => e.referrer),
    (e) => {
      try {
        return new URL(e.referrer as string).hostname;
      } catch {
        return e.referrer as string;
      }
    },
  );
  const utmCoverage = wa.length
    ? Math.round((wa.filter((e) => e.utm_source || e.gclid).length / wa.length) * 100)
    : 0;

  // ---- Funil por dimensão (clicks → opens → submits + taxas) ----
  type FunnelRow = {
    key: string;
    clicks: number;
    opens: number;
    submits: number;
    openRate: number; // opens / clicks
    submitRate: number; // submits / opens
    overall: number; // submits / clicks
  };
  const buildFunnel = (dim: (e: Ev) => string): FunnelRow[] => {
    const map = new Map<string, { clicks: number; opens: number; submits: number }>();
    for (const e of wa) {
      const k = dim(e) || "(não informado)";
      const cur = map.get(k) || { clicks: 0, opens: 0, submits: 0 };
      if (e.event === "whatsapp_click") cur.clicks += 1;
      if (e.event === "whatsapp_quiz_open") cur.opens += 1;
      if (e.event === "whatsapp_quiz_submit") cur.submits += 1;
      map.set(k, cur);
    }
    return [...map.entries()]
      .map(([key, v]) => ({
        key,
        ...v,
        openRate: v.clicks ? v.opens / v.clicks : 0,
        submitRate: v.opens ? v.submits / v.opens : 0,
        overall: v.clicks ? v.submits / v.clicks : 0,
      }))
      .sort((a, b) => b.clicks + b.opens + b.submits - (a.clicks + a.opens + a.submits));
  };
  const funnelByEquipment = buildFunnel((e) => e.equipment_type || "");
  const funnelByPlacement = buildFunnel((e) => e.placement || "");
  const telOpens = opens.filter((e) => e.surface === "global_intercept_tel").length;
  const waOpens = opens.filter(
    (e) => e.surface === "global_intercept" || e.surface === "float"
  ).length;

  const coveredCount = wa.filter((e) => isCovered(e.city)).length;
  const partnerCount = wa.filter((e) => e.city && !isCovered(e.city)).length;

  // Comparativo Modal (WhatsAppQuizDialog) vs Página /orcamento
  const isModalOpen = (e: Ev) =>
    e.event === "whatsapp_quiz_open" &&
    !!e.surface &&
    e.surface !== "orcamento_page";
  const isPageOpen = (e: Ev) =>
    e.event === "whatsapp_quiz_open" && e.surface === "orcamento_page";
  const isModalSubmit = (e: Ev) =>
    e.event === "whatsapp_quiz_submit" && e.surface !== "orcamento_page";
  const isPageSubmit = (e: Ev) =>
    e.event === "whatsapp_quiz_submit" && e.surface === "orcamento_page";
  const isModalWA = (e: Ev) =>
    e.event === "whatsapp_click" && e.surface !== "orcamento_quiz";
  const isPageWA = (e: Ev) =>
    e.event === "whatsapp_click" && e.surface === "orcamento_quiz";

  const compareRows = [
    {
      key: "Modal (WhatsAppQuizDialog)",
      opens: filteredAll.filter(isModalOpen).length,
      submits: filteredAll.filter(isModalSubmit).length,
      waClicks: filteredAll.filter(isModalWA).length,
    },
    {
      key: "Página /orcamento",
      opens: filteredAll.filter(isPageOpen).length,
      submits: filteredAll.filter(isPageSubmit).length,
      waClicks: filteredAll.filter(isPageWA).length,
    },
  ].map((r) => ({
    ...r,
    submitRate: r.opens ? r.submits / r.opens : 0,
    waRate: r.opens ? r.waClicks / r.opens : 0,
  }));

  const exportCSV = () => {
    const head =
      "timestamp,event,service,equipment_type,placement,city,neighborhood,address,surface,label,page\n";
    const rows = filteredAll
      .map((e) =>
        [
          new Date(e.timestamp).toISOString(),
          e.event,
          e.service || "",
          e.equipment_type || "",
          e.placement || "",
          e.city || "",
          e.neighborhood || "",
          e.address || "",
          e.surface || "",
          e.event_label || "",
          e.page_path || "",
        ]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([head + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mds-eventos-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    if (!confirm("Limpar todos os eventos locais?")) return;
    localStorage.removeItem("mds_events");
    setTick((t) => t + 1);
  };

  return (
    <div className="container py-8 space-y-6">
      <Helmet>
        <title>Conversões | Admin — Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Conversões</h1>
          <p className="text-sm text-muted-foreground">
            Eventos GA4/GTM rastreados localmente neste dispositivo. Para
            relatórios consolidados, consulte o GA4.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setTick((t) => t + 1)}>
            <RefreshCw className="h-4 w-4 mr-1" /> Atualizar
          </Button>
          <Button variant="outline" size="sm" onClick={exportCSV}>
            <Download className="h-4 w-4 mr-1" /> Exportar CSV
          </Button>
          <Button variant="destructive" size="sm" onClick={clearAll}>
            <Trash2 className="h-4 w-4 mr-1" /> Limpar
          </Button>
        </div>
      </header>

      <Card>
        <CardContent className="p-4 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wide text-muted-foreground mr-2">
            Período
          </span>
          {([
            ["7", "Últimos 7 dias"],
            ["30", "Últimos 30 dias"],
            ["90", "Últimos 90 dias"],
            ["all", "Tudo"],
            ["custom", "Personalizado"],
          ] as const).map(([v, l]) => (
            <Button
              key={v}
              variant={period === v ? "default" : "outline"}
              size="sm"
              onClick={() => setPeriod(v)}
            >
              {l}
            </Button>
          ))}
          {period === "custom" && (
            <div className="flex items-center gap-2 ml-2">
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-2 text-sm"
              />
              <span className="text-xs text-muted-foreground">até</span>
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-2 text-sm"
              />
            </div>
          )}
          <span className="ml-auto text-xs text-muted-foreground tabular-nums">
            {wa.length} eventos no período
          </span>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          ["Cliques WhatsApp", wa.length],
          ["Quiz aberto", opens.length],
          ["Quiz enviado", submits.length],
          [
            "Conversão (envio/abertura)",
            opens.length ? `${Math.round((submits.length / opens.length) * 100)}%` : "—",
          ],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Curitiba & RM (cobertura direta)</p>
            <p className="text-2xl font-bold tabular-nums">{coveredCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Outras cidades (parceiros)</p>
            <p className="text-2xl font-bold tabular-nums">{partnerCount}</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="service">
        <TabsList>
          <TabsTrigger value="service">Por serviço</TabsTrigger>
          <TabsTrigger value="city">Por cidade</TabsTrigger>
          <TabsTrigger value="neighborhood">Por bairro</TabsTrigger>
          <TabsTrigger value="route">Por rota</TabsTrigger>
          <TabsTrigger value="origin">Por origem</TabsTrigger>
          <TabsTrigger value="utm">Campanhas (UTM)</TabsTrigger>
          <TabsTrigger value="equipment">Equipamento</TabsTrigger>
          <TabsTrigger value="placement">Placement</TabsTrigger>
          <TabsTrigger value="funnel">Funil</TabsTrigger>
        </TabsList>

        <TabsContent value="service">
          <Card>
            <CardHeader>
              <CardTitle>Conversões por serviço</CardTitle>
            </CardHeader>
            <CardContent>
              <Table rows={byService} headLabel="Serviço" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="city">
          <Card>
            <CardHeader>
              <CardTitle>Conversões por cidade</CardTitle>
            </CardHeader>
            <CardContent>
              <Table rows={byCity} headLabel="Cidade" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="neighborhood">
          <Card>
            <CardHeader>
              <CardTitle>Conversões por bairro</CardTitle>
            </CardHeader>
            <CardContent>
              <Table rows={byNeighborhood} headLabel="Bairro" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="route">
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader><CardTitle>Cliques por rota</CardTitle></CardHeader>
              <CardContent><Table rows={byRoute} headLabel="Rota (page_path)" /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Quiz aberto por rota</CardTitle></CardHeader>
              <CardContent><Table rows={opensByRoute} headLabel="Rota" /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Quiz enviado por rota (lead)</CardTitle></CardHeader>
              <CardContent><Table rows={submitsByRoute} headLabel="Rota" /></CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="origin">
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Card>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">Aberturas via tel:</p>
                  <p className="text-2xl font-bold tabular-nums">{telOpens}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">Aberturas via wa.me / float</p>
                  <p className="text-2xl font-bold tabular-nums">{waOpens}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">Razão tel : wa.me</p>
                  <p className="text-2xl font-bold tabular-nums">
                    {waOpens ? (telOpens / waOpens).toFixed(2) : telOpens ? "∞" : "—"}
                  </p>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Aberturas do quiz por origem</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={opensBySurface} headLabel="Origem" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Envios do quiz (lead) por origem</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={submitsBySurface} headLabel="Origem" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="utm">
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">
                  Eventos com UTM preservado até o GA4
                </p>
                <p className="text-2xl font-bold tabular-nums">{utmCoverage}%</p>
                <p className="text-xs text-muted-foreground mt-1">
                  UTMs da URL de entrada ficam salvos (first e last touch) e são anexados a
                  todos os eventos — inclusive cliques de WhatsApp, ligação e QR code.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cliques por origem/mídia (utm_source / utm_medium)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={bySource} headLabel="Origem / mídia" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cliques por campanha (utm_campaign)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={byCampaign} headLabel="Campanha" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Referrers (site de origem)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={byReferrer} headLabel="Domínio" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="funnel">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Quiz aberto por serviço</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={opensByService} headLabel="Serviço" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Quiz enviado por serviço</CardTitle>
              </CardHeader>
              <CardContent>
                <Table rows={submitsByService} headLabel="Serviço" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="equipment">
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader><CardTitle>Cliques por equipamento</CardTitle></CardHeader>
              <CardContent><Table rows={byEquipment} headLabel="equipment_type" /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Quiz aberto por equipamento</CardTitle></CardHeader>
              <CardContent><Table rows={opensByEquipment} headLabel="equipment_type" /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Quiz enviado por equipamento</CardTitle></CardHeader>
              <CardContent><Table rows={submitsByEquipment} headLabel="equipment_type" /></CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="placement">
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader><CardTitle>Cliques por placement</CardTitle></CardHeader>
              <CardContent><Table rows={byPlacement} headLabel="placement (hero/final/sticky/...)" /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Quiz aberto por placement</CardTitle></CardHeader>
              <CardContent><Table rows={opensByPlacement} headLabel="placement" /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Quiz enviado por placement</CardTitle></CardHeader>
              <CardContent><Table rows={submitsByPlacement} headLabel="placement" /></CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Funil completo por serviço (clique → quiz aberto → enviado)</CardTitle>
        </CardHeader>
        <CardContent>
          {(() => {
            const services = Array.from(
              new Set([
                ...clicksByService.map(([s]) => s),
                ...opensByService.map(([s]) => s),
                ...submitsByService.map(([s]) => s),
              ]),
            );
            const map = (rows: [string, number][]) =>
              new Map(rows);
            const c = map(clicksByService);
            const o = map(opensByService);
            const s = map(submitsByService);
            const rows = services
              .map((svc) => {
                const cv = c.get(svc) || 0;
                const ov = o.get(svc) || 0;
                const sv = s.get(svc) || 0;
                return { svc, cv, ov, sv };
              })
              .sort((a, b) => b.cv + b.ov + b.sv - (a.cv + a.ov + a.sv));
            if (rows.length === 0)
              return (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  Sem dados ainda no período selecionado.
                </p>
              );
            return (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-xs text-muted-foreground">
                    <tr className="border-b">
                      <th className="text-left py-2">Serviço</th>
                      <th className="text-right py-2">Cliques</th>
                      <th className="text-right py-2">Quiz aberto</th>
                      <th className="text-right py-2">% abertura</th>
                      <th className="text-right py-2">Quiz enviado</th>
                      <th className="text-right py-2">% envio</th>
                      <th className="text-right py-2">Conv. total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(({ svc, cv, ov, sv }) => {
                      const pctOpen = cv ? Math.round((ov / cv) * 100) : 0;
                      const pctSubmit = ov ? Math.round((sv / ov) * 100) : 0;
                      const pctTotal = cv ? Math.round((sv / cv) * 100) : 0;
                      return (
                        <tr key={svc || "(?)"} className="border-b last:border-0">
                          <td className="py-2 font-medium">{svc || "(não informado)"}</td>
                          <td className="text-right tabular-nums">{cv}</td>
                          <td className="text-right tabular-nums">{ov}</td>
                          <td className="text-right tabular-nums text-muted-foreground">{pctOpen}%</td>
                          <td className="text-right tabular-nums">{sv}</td>
                          <td className="text-right tabular-nums text-muted-foreground">{pctSubmit}%</td>
                          <td className="text-right tabular-nums font-semibold">{pctTotal}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </CardContent>
      </Card>

      <FunnelTable
        title="Funil por equipamento (clique → aberto → enviado)"
        rows={funnelByEquipment}
        keyLabel="Equipamento"
      />

      <FunnelTable
        title="Funil por placement (hero / final / sticky / mid…)"
        rows={funnelByPlacement}
        keyLabel="Placement"
      />

      <Card>
        <CardHeader>
          <CardTitle>Modal vs Página /orçamento (taxa de abertura → envio → WhatsApp)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b">
                  <th className="text-left py-2">Canal</th>
                  <th className="text-right py-2">Aberturas</th>
                  <th className="text-right py-2">Envios (lead)</th>
                  <th className="text-right py-2">% envio</th>
                  <th className="text-right py-2">Cliques WhatsApp</th>
                  <th className="text-right py-2">% WhatsApp</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.key} className="border-b last:border-0">
                    <td className="py-2 font-medium">{r.key}</td>
                    <td className="text-right tabular-nums">{r.opens}</td>
                    <td className="text-right tabular-nums">{r.submits}</td>
                    <td className="text-right tabular-nums text-muted-foreground">
                      {r.opens ? `${Math.round(r.submitRate * 100)}%` : "—"}
                    </td>
                    <td className="text-right tabular-nums">{r.waClicks}</td>
                    <td className="text-right tabular-nums text-muted-foreground">
                      {r.opens ? `${Math.round(r.waRate * 100)}%` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] text-muted-foreground mt-2">
              Modal = WhatsAppQuizDialog (popups, CTAs, intercept). Página = /orcamento (fluxo premium com estimativa).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConversoesPanel;

const FunnelTable = ({
  title,
  rows,
  keyLabel,
}: {
  title: string;
  rows: Array<{
    key: string;
    clicks: number;
    opens: number;
    submits: number;
    openRate: number;
    submitRate: number;
    overall: number;
  }>;
  keyLabel: string;
}) => {
  const pct = (n: number) => `${Math.round(n * 100)}%`;
  const totalC = rows.reduce((s, r) => s + r.clicks, 0);
  const totalO = rows.reduce((s, r) => s + r.opens, 0);
  const totalS = rows.reduce((s, r) => s + r.submits, 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            Sem dados ainda no período selecionado.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b">
                  <th className="text-left py-2">{keyLabel}</th>
                  <th className="text-right py-2">Cliques</th>
                  <th className="text-right py-2">Aberturas</th>
                  <th className="text-right py-2">% ab.</th>
                  <th className="text-right py-2">Envios</th>
                  <th className="text-right py-2">% env.</th>
                  <th className="text-right py-2">Conv. total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.key} className="border-b last:border-0">
                    <td className="py-2 font-medium">{r.key}</td>
                    <td className="text-right tabular-nums">{r.clicks}</td>
                    <td className="text-right tabular-nums">{r.opens}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{pct(r.openRate)}</td>
                    <td className="text-right tabular-nums">{r.submits}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{pct(r.submitRate)}</td>
                    <td className="text-right tabular-nums font-semibold">{pct(r.overall)}</td>
                  </tr>
                ))}
                <tr className="border-t-2 font-semibold bg-muted/30">
                  <td className="py-2">Total</td>
                  <td className="text-right tabular-nums">{totalC}</td>
                  <td className="text-right tabular-nums">{totalO}</td>
                  <td className="text-right tabular-nums text-muted-foreground">
                    {totalC ? pct(totalO / totalC) : "—"}
                  </td>
                  <td className="text-right tabular-nums">{totalS}</td>
                  <td className="text-right tabular-nums text-muted-foreground">
                    {totalO ? pct(totalS / totalO) : "—"}
                  </td>
                  <td className="text-right tabular-nums">
                    {totalC ? pct(totalS / totalC) : "—"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};