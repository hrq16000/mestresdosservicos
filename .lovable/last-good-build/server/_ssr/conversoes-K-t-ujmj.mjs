import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { On as Download, S as Trash2, Y as RefreshCw } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B4ZFfXyf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conversoes-CIZqRhny.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COVERED = /* @__PURE__ */ new Set([
	"curitiba",
	"são josé dos pinhais",
	"sao jose dos pinhais",
	"pinhais",
	"colombo",
	"araucária",
	"araucaria",
	"campo largo"
]);
var norm = (s) => (s || "").trim().toLowerCase();
var isCovered = (city) => COVERED.has(norm(city));
var loadEvents = () => {
	try {
		const raw = localStorage.getItem("mds_events");
		if (!raw) return [];
		return JSON.parse(raw);
	} catch {
		return [];
	}
};
var groupBy = (events, key) => {
	const map = /* @__PURE__ */ new Map();
	for (const e of events) {
		const k = key(e) || "(não informado)";
		map.set(k, (map.get(k) || 0) + 1);
	}
	return [...map.entries()].sort((a, b) => b[1] - a[1]);
};
var Bar = ({ value, max }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "h-2 bg-muted rounded overflow-hidden",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-full bg-primary",
		style: { width: `${max ? value / max * 100 : 0}%` }
	})
});
var Table = ({ rows, headLabel }) => {
	const max = rows[0]?.[1] || 0;
	const total = rows.reduce((s, [, v]) => s + v, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: headLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total: ", total] })]
			}),
			rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground py-4 text-center",
				children: "Sem dados ainda. Eventos aparecerão conforme os usuários interagirem."
			}),
			rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-muted-foreground",
						children: value
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					value,
					max
				})]
			}, label))
		]
	});
};
var ConversoesPanel = () => {
	const [events, setEvents] = (0, import_react.useState)([]);
	const [tick, setTick] = (0, import_react.useState)(0);
	const [period, setPeriod] = (0, import_react.useState)("30");
	const [customFrom, setCustomFrom] = (0, import_react.useState)("");
	const [customTo, setCustomTo] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setEvents(loadEvents());
	}, [tick]);
	const { fromTs, toTs } = (0, import_react.useMemo)(() => {
		const now = Date.now();
		if (period === "all") return {
			fromTs: 0,
			toTs: now
		};
		if (period === "custom") return {
			fromTs: customFrom ? new Date(customFrom).getTime() : 0,
			toTs: customTo ? new Date(customTo).getTime() + 86399999 : now
		};
		return {
			fromTs: now - Number(period) * 864e5,
			toTs: now
		};
	}, [
		period,
		customFrom,
		customTo
	]);
	const filteredAll = (0, import_react.useMemo)(() => events.filter((e) => e.timestamp >= fromTs && e.timestamp <= toTs), [
		events,
		fromTs,
		toTs
	]);
	const wa = (0, import_react.useMemo)(() => filteredAll.filter((e) => [
		"whatsapp_click",
		"whatsapp_quiz_open",
		"whatsapp_quiz_submit"
	].includes(e.event)), [filteredAll]);
	const opens = wa.filter((e) => e.event === "whatsapp_quiz_open");
	const submits = wa.filter((e) => e.event === "whatsapp_quiz_submit");
	const byService = groupBy(wa, (e) => e.service || "");
	const opensByService = groupBy(opens, (e) => e.service || "");
	const submitsByService = groupBy(submits, (e) => e.service || "");
	const clicksByService = groupBy(wa.filter((e) => e.event === "whatsapp_click"), (e) => e.service || "");
	const byCity = groupBy(wa, (e) => e.city || "");
	const byNeighborhood = groupBy(wa.filter((e) => e.neighborhood), (e) => `${e.neighborhood} — ${e.city || "?"}`);
	const byRoute = groupBy(wa, (e) => e.page_path || "");
	const opensByRoute = groupBy(opens, (e) => e.page_path || "");
	const submitsByRoute = groupBy(submits, (e) => e.page_path || "");
	const SURFACE_LABELS = {
		global_intercept: "Link WhatsApp (wa.me)",
		global_intercept_tel: "Botão Telefone (tel:)",
		global_event: "Programático (CTA app)",
		float: "Botão flutuante",
		cta_button: "CTA padrão (página)",
		hero: "Hero (topo)",
		exit_intent: "Exit intent (popup saída)",
		orcamento_quiz: "Página /orcamento-quiz"
	};
	const labelSurface = (s) => SURFACE_LABELS[s] || s;
	const opensBySurface = groupBy(opens, (e) => labelSurface(e.surface || "(sem origem)"));
	const submitsBySurface = groupBy(submits, (e) => labelSurface(e.surface || "(sem origem)"));
	const byEquipment = groupBy(wa, (e) => e.equipment_type || "");
	const opensByEquipment = groupBy(opens, (e) => e.equipment_type || "");
	const submitsByEquipment = groupBy(submits, (e) => e.equipment_type || "");
	const byPlacement = groupBy(wa, (e) => e.placement || "");
	const opensByPlacement = groupBy(opens, (e) => e.placement || "");
	const submitsByPlacement = groupBy(submits, (e) => e.placement || "");
	const utmLabel = (e) => e.utm_source || e.gclid ? `${e.utm_source || (e.gclid ? "google-ads" : "?")} / ${e.utm_medium || "(sem medium)"}` : "(direto / sem UTM)";
	const bySource = groupBy(wa, utmLabel);
	const byCampaign = groupBy(wa, (e) => e.utm_campaign || "(sem campanha)");
	const byReferrer = groupBy(wa.filter((e) => e.referrer), (e) => {
		try {
			return new URL(e.referrer).hostname;
		} catch {
			return e.referrer;
		}
	});
	const utmCoverage = wa.length ? Math.round(wa.filter((e) => e.utm_source || e.gclid).length / wa.length * 100) : 0;
	const buildFunnel = (dim) => {
		const map = /* @__PURE__ */ new Map();
		for (const e of wa) {
			const k = dim(e) || "(não informado)";
			const cur = map.get(k) || {
				clicks: 0,
				opens: 0,
				submits: 0
			};
			if (e.event === "whatsapp_click") cur.clicks += 1;
			if (e.event === "whatsapp_quiz_open") cur.opens += 1;
			if (e.event === "whatsapp_quiz_submit") cur.submits += 1;
			map.set(k, cur);
		}
		return [...map.entries()].map(([key, v]) => ({
			key,
			...v,
			openRate: v.clicks ? v.opens / v.clicks : 0,
			submitRate: v.opens ? v.submits / v.opens : 0,
			overall: v.clicks ? v.submits / v.clicks : 0
		})).sort((a, b) => b.clicks + b.opens + b.submits - (a.clicks + a.opens + a.submits));
	};
	const funnelByEquipment = buildFunnel((e) => e.equipment_type || "");
	const funnelByPlacement = buildFunnel((e) => e.placement || "");
	const telOpens = opens.filter((e) => e.surface === "global_intercept_tel").length;
	const waOpens = opens.filter((e) => e.surface === "global_intercept" || e.surface === "float").length;
	const coveredCount = wa.filter((e) => isCovered(e.city)).length;
	const partnerCount = wa.filter((e) => e.city && !isCovered(e.city)).length;
	const isModalOpen = (e) => e.event === "whatsapp_quiz_open" && !!e.surface && e.surface !== "orcamento_page";
	const isPageOpen = (e) => e.event === "whatsapp_quiz_open" && e.surface === "orcamento_page";
	const isModalSubmit = (e) => e.event === "whatsapp_quiz_submit" && e.surface !== "orcamento_page";
	const isPageSubmit = (e) => e.event === "whatsapp_quiz_submit" && e.surface === "orcamento_page";
	const isModalWA = (e) => e.event === "whatsapp_click" && e.surface !== "orcamento_quiz";
	const isPageWA = (e) => e.event === "whatsapp_click" && e.surface === "orcamento_quiz";
	const compareRows = [{
		key: "Modal (WhatsAppQuizDialog)",
		opens: filteredAll.filter(isModalOpen).length,
		submits: filteredAll.filter(isModalSubmit).length,
		waClicks: filteredAll.filter(isModalWA).length
	}, {
		key: "Página /orcamento",
		opens: filteredAll.filter(isPageOpen).length,
		submits: filteredAll.filter(isPageSubmit).length,
		waClicks: filteredAll.filter(isPageWA).length
	}].map((r) => ({
		...r,
		submitRate: r.opens ? r.submits / r.opens : 0,
		waRate: r.opens ? r.waClicks / r.opens : 0
	}));
	const exportCSV = () => {
		const head = "timestamp,event,service,equipment_type,placement,city,neighborhood,address,surface,label,page\n";
		const rows = filteredAll.map((e) => [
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
			e.page_path || ""
		].map((v) => `"${String(v).replace(/"/g, "\"\"")}"`).join(",")).join("\n");
		const blob = new Blob([head + rows], { type: "text/csv" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `mds-eventos-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const clearAll = () => {
		if (!confirm("Limpar todos os eventos locais?")) return;
		localStorage.removeItem("mds_events");
		setTick((t) => t + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conversões | Admin — Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl md:text-3xl font-bold",
					children: "Conversões"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Eventos GA4/GTM rastreados localmente neste dispositivo. Para relatórios consolidados, consulte o GA4."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => setTick((t) => t + 1),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-1" }), " Atualizar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: exportCSV,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " Exportar CSV"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "destructive",
							size: "sm",
							onClick: clearAll,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 mr-1" }), " Limpar"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "p-4 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-wide text-muted-foreground mr-2",
						children: "Período"
					}),
					[
						["7", "Últimos 7 dias"],
						["30", "Últimos 30 dias"],
						["90", "Últimos 90 dias"],
						["all", "Tudo"],
						["custom", "Personalizado"]
					].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: period === v ? "default" : "outline",
						size: "sm",
						onClick: () => setPeriod(v),
						children: l
					}, v)),
					period === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 ml-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: customFrom,
								onChange: (e) => setCustomFrom(e.target.value),
								className: "h-9 rounded-md border border-input bg-background px-2 text-sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "até"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: customTo,
								onChange: (e) => setCustomTo(e.target.value),
								className: "h-9 rounded-md border border-input bg-background px-2 text-sm"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-xs text-muted-foreground tabular-nums",
						children: [wa.length, " eventos no período"]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-3",
				children: [
					["Cliques WhatsApp", wa.length],
					["Quiz aberto", opens.length],
					["Quiz enviado", submits.length],
					["Conversão (envio/abertura)", opens.length ? `${Math.round(submits.length / opens.length * 100)}%` : "—"]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: value
					})]
				}) }, String(label)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 md:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Curitiba & RM (cobertura direta)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: coveredCount
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Outras cidades (parceiros)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: partnerCount
					})]
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "service",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "service",
							children: "Por serviço"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "city",
							children: "Por cidade"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "neighborhood",
							children: "Por bairro"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "route",
							children: "Por rota"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "origin",
							children: "Por origem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "utm",
							children: "Campanhas (UTM)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "equipment",
							children: "Equipamento"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "placement",
							children: "Placement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "funnel",
							children: "Funil"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "service",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Conversões por serviço" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
							rows: byService,
							headLabel: "Serviço"
						}) })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "city",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Conversões por cidade" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
							rows: byCity,
							headLabel: "Cidade"
						}) })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "neighborhood",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Conversões por bairro" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
							rows: byNeighborhood,
							headLabel: "Bairro"
						}) })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "route",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cliques por rota" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: byRoute,
									headLabel: "Rota (page_path)"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz aberto por rota" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: opensByRoute,
									headLabel: "Rota"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz enviado por rota (lead)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: submitsByRoute,
									headLabel: "Rota"
								}) })] })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "origin",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 md:grid-cols-3 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Aberturas via tel:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-2xl font-bold tabular-nums",
												children: telOpens
											})]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Aberturas via wa.me / float"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-2xl font-bold tabular-nums",
												children: waOpens
											})]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Razão tel : wa.me"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-2xl font-bold tabular-nums",
												children: waOpens ? (telOpens / waOpens).toFixed(2) : telOpens ? "∞" : "—"
											})]
										}) })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Aberturas do quiz por origem" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: opensBySurface,
									headLabel: "Origem"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Envios do quiz (lead) por origem" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: submitsBySurface,
									headLabel: "Origem"
								}) })] })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "utm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Eventos com UTM preservado até o GA4"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-2xl font-bold tabular-nums",
											children: [utmCoverage, "%"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mt-1",
											children: "UTMs da URL de entrada ficam salvos (first e last touch) e são anexados a todos os eventos — inclusive cliques de WhatsApp, ligação e QR code."
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cliques por origem/mídia (utm_source / utm_medium)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: bySource,
									headLabel: "Origem / mídia"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cliques por campanha (utm_campaign)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: byCampaign,
									headLabel: "Campanha"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Referrers (site de origem)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: byReferrer,
									headLabel: "Domínio"
								}) })] })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "funnel",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz aberto por serviço" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
								rows: opensByService,
								headLabel: "Serviço"
							}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz enviado por serviço" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
								rows: submitsByService,
								headLabel: "Serviço"
							}) })] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "equipment",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cliques por equipamento" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: byEquipment,
									headLabel: "equipment_type"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz aberto por equipamento" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: opensByEquipment,
									headLabel: "equipment_type"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz enviado por equipamento" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: submitsByEquipment,
									headLabel: "equipment_type"
								}) })] })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "placement",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cliques por placement" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: byPlacement,
									headLabel: "placement (hero/final/sticky/...)"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz aberto por placement" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: opensByPlacement,
									headLabel: "placement"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quiz enviado por placement" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									rows: submitsByPlacement,
									headLabel: "placement"
								}) })] })
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Funil completo por serviço (clique → quiz aberto → enviado)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: (() => {
				const services = Array.from(/* @__PURE__ */ new Set([
					...clicksByService.map(([s]) => s),
					...opensByService.map(([s]) => s),
					...submitsByService.map(([s]) => s)
				]));
				const map = (rows) => new Map(rows);
				const c = map(clicksByService);
				const o = map(opensByService);
				const s = map(submitsByService);
				const rows = services.map((svc) => {
					return {
						svc,
						cv: c.get(svc) || 0,
						ov: o.get(svc) || 0,
						sv: s.get(svc) || 0
					};
				}).sort((a, b) => b.cv + b.ov + b.sv - (a.cv + a.ov + a.sv));
				if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground py-4 text-center",
					children: "Sem dados ainda no período selecionado."
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "text-xs text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left py-2",
										children: "Serviço"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right py-2",
										children: "Cliques"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right py-2",
										children: "Quiz aberto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right py-2",
										children: "% abertura"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right py-2",
										children: "Quiz enviado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right py-2",
										children: "% envio"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right py-2",
										children: "Conv. total"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map(({ svc, cv, ov, sv }) => {
							const pctOpen = cv ? Math.round(ov / cv * 100) : 0;
							const pctSubmit = ov ? Math.round(sv / ov * 100) : 0;
							const pctTotal = cv ? Math.round(sv / cv * 100) : 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-medium",
										children: svc || "(não informado)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right tabular-nums",
										children: cv
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right tabular-nums",
										children: ov
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "text-right tabular-nums text-muted-foreground",
										children: [pctOpen, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right tabular-nums",
										children: sv
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "text-right tabular-nums text-muted-foreground",
										children: [pctSubmit, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "text-right tabular-nums font-semibold",
										children: [pctTotal, "%"]
									})
								]
							}, svc || "(?)");
						}) })]
					})
				});
			})() })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FunnelTable, {
				title: "Funil por equipamento (clique → aberto → enviado)",
				rows: funnelByEquipment,
				keyLabel: "Equipamento"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FunnelTable, {
				title: "Funil por placement (hero / final / sticky / mid…)",
				rows: funnelByPlacement,
				keyLabel: "Placement"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Modal vs Página /orçamento (taxa de abertura → envio → WhatsApp)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-x-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left py-2",
									children: "Canal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right py-2",
									children: "Aberturas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right py-2",
									children: "Envios (lead)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right py-2",
									children: "% envio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right py-2",
									children: "Cliques WhatsApp"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right py-2",
									children: "% WhatsApp"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: compareRows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 font-medium",
								children: r.key
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right tabular-nums",
								children: r.opens
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right tabular-nums",
								children: r.submits
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right tabular-nums text-muted-foreground",
								children: r.opens ? `${Math.round(r.submitRate * 100)}%` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right tabular-nums",
								children: r.waClicks
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right tabular-nums text-muted-foreground",
								children: r.opens ? `${Math.round(r.waRate * 100)}%` : "—"
							})
						]
					}, r.key)) })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground mt-2",
					children: "Modal = WhatsAppQuizDialog (popups, CTAs, intercept). Página = /orcamento (fluxo premium com estimativa)."
				})]
			}) })] })
		]
	});
};
var FunnelTable = ({ title, rows, keyLabel }) => {
	const pct = (n) => `${Math.round(n * 100)}%`;
	const totalC = rows.reduce((s, r) => s + r.clicks, 0);
	const totalO = rows.reduce((s, r) => s + r.opens, 0);
	const totalS = rows.reduce((s, r) => s + r.submits, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: title }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground py-4 text-center",
		children: "Sem dados ainda no período selecionado."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
				className: "text-xs text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: keyLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-right py-2",
							children: "Cliques"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-right py-2",
							children: "Aberturas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-right py-2",
							children: "% ab."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-right py-2",
							children: "Envios"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-right py-2",
							children: "% env."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-right py-2",
							children: "Conv. total"
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-b last:border-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2 font-medium",
						children: r.key
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: r.clicks
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: r.opens
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums text-muted-foreground",
						children: pct(r.openRate)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: r.submits
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums text-muted-foreground",
						children: pct(r.submitRate)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums font-semibold",
						children: pct(r.overall)
					})
				]
			}, r.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-t-2 font-semibold bg-muted/30",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2",
						children: "Total"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: totalC
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: totalO
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums text-muted-foreground",
						children: totalC ? pct(totalO / totalC) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: totalS
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums text-muted-foreground",
						children: totalO ? pct(totalS / totalO) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right tabular-nums",
						children: totalC ? pct(totalS / totalC) : "—"
					})
				]
			})] })]
		})
	}) })] });
};
var SplitComponent = ConversoesPanel;
//#endregion
export { SplitComponent as component };
