import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { R as Settings2, S as Trash2, Y as RefreshCw, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { n as getVitals, t as clearVitals } from "./webVitals-CI1pQGBg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/web-vitals-BenGAcp8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var percentile = (xs, p) => {
	if (!xs.length) return 0;
	const s = [...xs].sort((a, b) => a - b);
	return s[Math.min(s.length - 1, Math.floor(s.length * p))];
};
var avg = (xs) => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
var ratingForRoute = (lcp, cls, lcpLimit, clsLimit) => {
	if (lcp > lcpLimit * 1.6 || cls > clsLimit * 2.5) return "poor";
	if (lcp > lcpLimit || cls > clsLimit) return "needs-improvement";
	return "good";
};
var ratingClass = (r) => r === "good" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300" : r === "needs-improvement" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
var SETTINGS_KEY = "wv_alert_settings_v1";
var defaultSettings = {
	lcpLimit: 2500,
	clsLimit: .1,
	percentile: .75,
	days: 14
};
var WebVitalsPanel = () => {
	const [records, setRecords] = (0, import_react.useState)([]);
	const [source, setSource] = (0, import_react.useState)("supabase");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [tick, setTick] = (0, import_react.useState)(0);
	const [settings, setSettings] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(SETTINGS_KEY);
			if (raw) return {
				...defaultSettings,
				...JSON.parse(raw)
			};
		} catch {}
		return defaultSettings;
	});
	const updateSettings = (patch) => {
		setSettings((prev) => {
			const next = {
				...prev,
				...patch
			};
			try {
				localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	(0, import_react.useEffect)(() => {
		let alive = true;
		(async () => {
			setLoading(true);
			const since = (/* @__PURE__ */ new Date(Date.now() - settings.days * 24 * 3600 * 1e3)).toISOString();
			const { data, error } = await supabase.from("web_vitals").select("route,metric,value,rating,created_at").gte("created_at", since).order("created_at", { ascending: false }).limit(5e3);
			if (!alive) return;
			if (!error && data) {
				setSource("supabase");
				setRecords(data.map((r) => ({
					route: r.route,
					metric: r.metric,
					value: Number(r.value),
					rating: r.rating,
					ts: new Date(r.created_at).getTime()
				})));
			} else {
				setSource("local");
				setRecords(getVitals());
			}
			setLoading(false);
		})();
		return () => {
			alive = false;
		};
	}, [tick, settings.days]);
	const agg = (0, import_react.useMemo)(() => {
		const byRoute = /* @__PURE__ */ new Map();
		for (const r of records) {
			const arr = byRoute.get(r.route) || [];
			arr.push(r);
			byRoute.set(r.route, arr);
		}
		return Array.from(byRoute.entries()).map(([route, arr]) => {
			const lcps = arr.filter((x) => x.metric === "LCP").map((x) => x.value);
			const clss = arr.filter((x) => x.metric === "CLS").map((x) => x.value);
			const lcpAvg = avg(lcps);
			const lcpP75 = percentile(lcps, settings.percentile);
			const clsAvg = avg(clss);
			const clsP75 = percentile(clss, settings.percentile);
			return {
				route,
				lcpAvg,
				lcpP75,
				clsAvg,
				clsP75,
				samples: arr.length,
				worst: ratingForRoute(lcpP75, clsP75, settings.lcpLimit, settings.clsLimit)
			};
		}).sort((a, b) => {
			const order = {
				poor: 0,
				"needs-improvement": 1,
				good: 2
			};
			return order[a.worst] - order[b.worst] || b.samples - a.samples;
		});
	}, [records, settings]);
	const alerts = agg.filter((a) => a.worst !== "good");
	const bairroAlerts = alerts.filter((a) => /\/tecnicos\/[^/]+\/[^/]+/.test(a.route));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Web Vitals (CLS/LCP) — Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 max-w-5xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
				to: "/admin",
				className: "text-sm text-muted-foreground inline-flex items-center gap-1 mb-4 hover:text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar ao admin"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-6 flex items-start justify-between gap-3 flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-bold text-primary",
					children: "Web Vitals por rota"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground mt-1",
					children: [
						"CLS e LCP agregados nos últimos ",
						settings.days,
						" dias. Limites: LCP < ",
						settings.lcpLimit,
						"ms · CLS < ",
						settings.clsLimit,
						" · percentil p",
						Math.round(settings.percentile * 100),
						".",
						" ",
						"Fonte: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: source === "supabase" ? "Supabase (cross-usuário)" : "localStorage (fallback)" }),
						loading && " — carregando…"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => setTick((t) => t + 1),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-1" }), " Atualizar"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => {
							if (confirm("Apagar todas as métricas armazenadas localmente?")) {
								clearVitals();
								setTick((t) => t + 1);
							}
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 mr-1" }), " Limpar"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 border rounded-lg p-4 bg-muted/30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-sm",
						children: "Limiares de alerta (salvos no navegador)"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid sm:grid-cols-4 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "LCP máximo (ms)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 500,
								max: 1e4,
								value: settings.lcpLimit,
								onChange: (e) => updateSettings({ lcpLimit: Math.max(500, Number(e.target.value) || 2500) })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "CLS máximo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								max: 1,
								step: .01,
								value: settings.clsLimit,
								onChange: (e) => updateSettings({ clsLimit: Math.max(0, Number(e.target.value) || .1) })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Percentil"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: String(settings.percentile),
								onValueChange: (v) => updateSettings({ percentile: Number(v) }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "bg-background z-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "0.75",
										children: "p75 (padrão Google)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "0.9",
										children: "p90 (mais rigoroso)"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Janela (dias)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: String(settings.days),
								onValueChange: (v) => updateSettings({ days: Number(v) }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
									className: "bg-background z-50",
									children: [
										3,
										7,
										14,
										30
									].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: String(d),
										children: [d, " dias"]
									}, d))
								})]
							})]
						})
					]
				})]
			}),
			alerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 rounded-lg border border-amber-300/60 bg-amber-50 dark:bg-amber-900/20 p-4 flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "text-amber-900 dark:text-amber-200",
						children: [
							alerts.length,
							" rota",
							alerts.length > 1 ? "s" : "",
							" acima do limite",
							bairroAlerts.length > 0 && ` — ${bairroAlerts.length} em páginas bairro×especialidade`
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "list-disc ml-5 mt-1 text-amber-900/90 dark:text-amber-200/80",
						children: alerts.slice(0, 6).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "text-xs",
								children: a.route
							}),
							" — LCP p",
							Math.round(settings.percentile * 100),
							" ",
							Math.round(a.lcpP75),
							"ms · CLS p",
							Math.round(settings.percentile * 100),
							" ",
							a.clsP75.toFixed(3)
						] }, a.route))
					})]
				})]
			}),
			agg.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground py-12 text-center border border-dashed rounded-lg",
				children: "Sem amostras ainda. Navegue pelo site (em outra aba) e volte aqui."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto border rounded-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-muted/50 text-xs uppercase tracking-wide",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left px-3 py-2",
								children: "Rota"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right px-3 py-2",
								children: "LCP avg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right px-3 py-2",
								children: "LCP p75"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right px-3 py-2",
								children: "CLS avg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right px-3 py-2",
								children: "CLS p75"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right px-3 py-2",
								children: "Amostras"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right px-3 py-2",
								children: "Status"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: agg.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 font-mono text-xs break-all",
								children: a.route
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-3 py-2 text-right tabular-nums",
								children: [Math.round(a.lcpAvg), "ms"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-3 py-2 text-right tabular-nums",
								children: [Math.round(a.lcpP75), "ms"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 text-right tabular-nums",
								children: a.clsAvg.toFixed(3)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 text-right tabular-nums",
								children: a.clsP75.toFixed(3)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 text-right",
								children: a.samples
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 text-right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${ratingClass(a.worst)}`,
									children: a.worst === "good" ? "OK" : a.worst === "needs-improvement" ? "Atenção" : "Crítico"
								})
							})
						]
					}, a.route)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-muted-foreground mt-4",
				children: "Coleta local (localStorage) por dispositivo. Para agregação cross-usuário, integre `getVitals()` a uma tabela no backend."
			})
		]
	})] });
};
var SplitComponent = WebVitalsPanel;
//#endregion
export { SplitComponent as component };
