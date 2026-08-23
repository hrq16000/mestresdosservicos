import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { On as Download, Y as RefreshCw, y as Trophy } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B4ZFfXyf.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analytics-conversao-CB4BeNKp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PERIODS = [
	{
		id: "7",
		label: "7 dias"
	},
	{
		id: "30",
		label: "30 dias"
	},
	{
		id: "90",
		label: "90 dias"
	}
];
var isCall = (r) => r.metadata?.channel === "call";
var emptyAgg = (key) => ({
	key,
	popupOpens: 0,
	whatsappClicks: 0,
	calls: 0,
	submits: 0,
	total: 0,
	conversionRate: 0,
	rateOpenToClick: 0,
	rateClickToAction: 0
});
var aggregate = (rows, keyOf) => {
	const map = /* @__PURE__ */ new Map();
	for (const r of rows) {
		const key = keyOf(r) || "(não informado)";
		const a = map.get(key) ?? emptyAgg(key);
		if (r.event_type === "wa_funnel_open") a.popupOpens += 1;
		else if (r.event_type === "wa_funnel_submit") a.submits += 1;
		else if (r.event_type === "wa_click") if (isCall(r)) a.calls += 1;
		else a.whatsappClicks += 1;
		a.total += 1;
		map.set(key, a);
	}
	return [...map.values()].map((a) => ({
		...a,
		conversionRate: a.popupOpens > 0 ? a.submits / a.popupOpens * 100 : 0,
		rateOpenToClick: a.popupOpens > 0 ? (a.whatsappClicks + a.calls) / a.popupOpens * 100 : 0,
		rateClickToAction: a.whatsappClicks + a.calls > 0 ? (a.submits + a.calls) / (a.whatsappClicks + a.calls) * 100 : 0
	})).sort((a, b) => b.submits - a.submits || b.total - a.total);
};
var toCsv = (rows, label) => [`${label},aberturas_popup,cliques_whatsapp,chamadas,envios,total,popup_para_clique_%,clique_para_acao_%,taxa_conversao_total_%`, ...rows.map((r) => [
	`"${r.key.replace(/"/g, "\"\"")}"`,
	r.popupOpens,
	r.whatsappClicks,
	r.calls,
	r.submits,
	r.total,
	r.rateOpenToClick.toFixed(1),
	r.rateClickToAction.toFixed(1),
	r.conversionRate.toFixed(1)
].join(","))].join("\n");
var AggTable = ({ rows, label, highlight }) => {
	const best = highlight ? rows.filter((r) => r.popupOpens >= 5).slice().sort((a, b) => b.conversionRate - a.conversionRate).slice(0, 3).map((r) => r.key) : [];
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground py-6 text-center",
		children: "Sem eventos no período selecionado."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "text-left text-xs text-muted-foreground border-b border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 px-2 text-right",
						children: "Popup"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 px-2 text-right",
						children: "WhatsApp"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 px-2 text-right",
						children: "Chamadas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 px-2 text-right",
						children: "Envios"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 px-2 text-right",
						title: "Popup abriu → clicou no WhatsApp/ligação",
						children: "Popup → clique"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 px-2 text-right",
						title: "Clicou → enviou triagem ou ligou",
						children: "Clique → ação"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pl-2 text-right",
						children: "Conversão total"
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-b border-border/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2 pr-3 font-medium break-all",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2",
							children: [r.key, best.includes(r.key) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "secondary",
								className: "gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
									className: "h-3 w-3",
									"aria-hidden": "true"
								}), " Melhor conversão"]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2 px-2 text-right tabular-nums",
						children: r.popupOpens
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2 px-2 text-right tabular-nums",
						children: r.whatsappClicks
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2 px-2 text-right tabular-nums",
						children: r.calls
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2 px-2 text-right tabular-nums",
						children: r.submits
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "py-2 px-2 text-right tabular-nums",
						children: [r.rateOpenToClick.toFixed(1), "%"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "py-2 px-2 text-right tabular-nums",
						children: [r.rateClickToAction.toFixed(1), "%"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "py-2 pl-2 text-right tabular-nums",
						children: [r.conversionRate.toFixed(1), "%"]
					})
				]
			}, r.key)) })]
		})
	});
};
var AnalyticsConversaoPanel = () => {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [period, setPeriod] = (0, import_react.useState)("30");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [tick, setTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let active = true;
		setLoading(true);
		const since = (/* @__PURE__ */ new Date(Date.now() - Number(period) * 864e5)).toISOString();
		supabase.from("click_events").select("created_at,path,event_type,funnel_stage,attribution_channel,utm_source,utm_medium,utm_campaign,cta_location,metadata").gte("created_at", since).order("created_at", { ascending: false }).limit(5e3).then(({ data, error: err }) => {
			if (!active) return;
			if (err) setError(err.message);
			else {
				setError(null);
				setRows(data ?? []);
			}
			setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [period, tick]);
	const byPage = (0, import_react.useMemo)(() => aggregate(rows, (r) => r.path), [rows]);
	const byOrigin = (0, import_react.useMemo)(() => aggregate(rows, (r) => r.attribution_channel || "direto"), [rows]);
	const byUtm = (0, import_react.useMemo)(() => aggregate(rows, (r) => [
		r.utm_source || "sem-source",
		r.utm_medium || "sem-medium",
		r.utm_campaign || "sem-campanha"
	].join(" / ")), [rows]);
	const byCta = (0, import_react.useMemo)(() => aggregate(rows, (r) => r.cta_location || "(sem posição)"), [rows]);
	const totals = (0, import_react.useMemo)(() => {
		return aggregate(rows, () => "total")[0] ?? emptyAgg("total");
	}, [rows]);
	const download = (data, name, label) => {
		const blob = new Blob([toCsv(data, label)], { type: "text/csv;charset=utf-8" });
		const a = document.createElement("a");
		a.href = URL.createObjectURL(blob);
		a.download = `${name}-${period}d.csv`;
		a.click();
		URL.revokeObjectURL(a.href);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "container max-w-6xl py-8 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Analytics de conversão | Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Analytics de conversão"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Aberturas do popup de triagem, cliques no WhatsApp e chamadas — por página, origem e UTM."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [PERIODS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: period === p.id ? "default" : "outline",
						onClick: () => setPeriod(p.id),
						children: p.label
					}, p.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => setTick((t) => t + 1),
						"aria-label": "Atualizar dados",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" })
					})]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-destructive",
				children: ["Erro ao carregar eventos: ", error]
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Carregando eventos…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-3",
				children: [
					{
						label: "Aberturas do popup",
						value: totals.popupOpens
					},
					{
						label: "Cliques no WhatsApp",
						value: totals.whatsappClicks
					},
					{
						label: "Chamadas",
						value: totals.calls
					},
					{
						label: "Envios da triagem",
						value: totals.submits
					}
				].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: k.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: k.value
					})]
				}) }, k.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "flex-row items-center justify-between space-y-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Consolidado"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => download(byPage, "conversao-por-pagina", "pagina"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " CSV por página"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "pagina",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "pagina",
							children: "Por página"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "origem",
							children: "Por origem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "utm",
							children: "Por UTM"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "cta",
							children: "Por posição do CTA"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "pagina",
						className: "pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AggTable, {
							rows: byPage,
							label: "Página",
							highlight: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "origem",
						className: "pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AggTable, {
							rows: byOrigin,
							label: "Origem"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "utm",
						className: "pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AggTable, {
							rows: byUtm,
							label: "source / medium / campanha"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "cta",
						className: "pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AggTable, {
							rows: byCta,
							label: "Posição do CTA"
						})
					})
				]
			}) })] })
		]
	});
};
var SplitComponent = AnalyticsConversaoPanel;
//#endregion
export { SplitComponent as component };
