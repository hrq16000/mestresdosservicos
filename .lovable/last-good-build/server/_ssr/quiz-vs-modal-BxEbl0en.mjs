import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Y as RefreshCw } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz-vs-modal-BXiZqBA4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODAL_SURFACES = /* @__PURE__ */ new Set([
	"quiz_submit",
	"global_intercept",
	"global_intercept_tel",
	"global_event",
	"hero",
	"float",
	"sticky_mobile",
	"modal"
]);
var PAGE_SURFACES = /* @__PURE__ */ new Set(["orcamento_page", "orcamento_quiz"]);
var GEO_COLORS = {
	gps: "bg-emerald-500",
	ip: "bg-sky-500",
	manual: "bg-amber-500",
	denied: "bg-rose-500",
	unavailable: "bg-muted-foreground"
};
var GEO_LABELS = {
	gps: "GPS aceito",
	ip: "IP (fallback)",
	manual: "Preenchimento manual",
	denied: "GPS negado",
	unavailable: "GPS indisponível"
};
var classifyGeo = (label) => {
	if (!label) return null;
	if (label.startsWith("gps_accepted")) return "gps";
	if (label.startsWith("ip_used")) return "ip";
	if (label.startsWith("manual_")) return "manual";
	if (label.startsWith("gps_denied")) return "denied";
	if (label.startsWith("gps_unavailable")) return "unavailable";
	return null;
};
var emptyBucket = () => ({
	opens: 0,
	submits: 0,
	whats: 0,
	gpsConfirmed: 0,
	addressConfirmed: 0
});
var classify = (s) => {
	if (!s) return "other";
	if (PAGE_SURFACES.has(s)) return "page";
	if (MODAL_SURFACES.has(s)) return "modal";
	return "other";
};
var loadEvents = () => {
	try {
		const raw = localStorage.getItem("mds_events");
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
};
var pct = (a, b) => b > 0 ? `${(a / b * 100).toFixed(1)}%` : "—";
var MetricRow = ({ label, modal, page }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "grid grid-cols-3 gap-3 py-2 border-b border-border/40 text-sm",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-muted-foreground",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-semibold text-foreground",
			children: modal
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-semibold text-primary",
			children: page
		})
	]
});
var QuizVsModalPanel = () => {
	const [events, setEvents] = (0, import_react.useState)([]);
	const [tick, setTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		setEvents(loadEvents());
	}, [tick]);
	const { modal, page } = (0, import_react.useMemo)(() => {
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
		return {
			modal: m,
			page: p
		};
	}, [events]);
	const geo = (0, import_react.useMemo)(() => {
		const buckets = {
			orcamento: {
				gps: 0,
				ip: 0,
				manual: 0,
				denied: 0,
				unavailable: 0
			},
			other: {
				gps: 0,
				ip: 0,
				manual: 0,
				denied: 0,
				unavailable: 0
			}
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
		return {
			...buckets,
			totalOrc,
			totalOther
		};
	}, [events]);
	const total = events.length;
	const GeoBar = ({ title, data, total }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold text-foreground",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-xs text-muted-foreground",
				children: [total, " eventos"]
			})]
		}), total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground italic",
			children: "Sem eventos registrados ainda."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-4 w-full overflow-hidden rounded-full bg-muted",
			children: Object.keys(data).map((k) => data[k] > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `${GEO_COLORS[k]} h-full transition-all`,
				style: { width: `${data[k] / total * 100}%` },
				title: `${GEO_LABELS[k]}: ${data[k]}`
			}, k) : null)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid grid-cols-2 gap-x-4 gap-y-1 text-xs",
			children: Object.keys(data).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-2 w-2 rounded-full ${GEO_COLORS[k]}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: GEO_LABELS[k]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto font-medium text-foreground",
						children: [
							data[k],
							" (",
							pct(data[k], total),
							")"
						]
					})
				]
			}, k))
		})] })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Quiz Modal vs Página — Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container max-w-4xl py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold",
					children: "Quiz: Modal vs Página"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Comparativo de abertura, envio e conversão após GPS / endereço confirmado. Fonte: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "localStorage.mds_events" }),
						" (",
						total,
						" eventos)."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => setTick((t) => t + 1),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-2" }), " Atualizar"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Funil comparativo"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-3 pb-2 text-xs uppercase text-muted-foreground border-b",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Métrica" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "WhatsAppQuizDialog (modal)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "OrcamentoQuiz (/orcamento)" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
					label: "Aberturas (quiz_open)",
					modal: modal.opens,
					page: page.opens
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
					label: "Envios (quiz_submit)",
					modal: modal.submits,
					page: page.submits
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
					label: "Cliques WhatsApp atribuídos",
					modal: modal.whats,
					page: page.whats
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
					label: "Taxa de envio (submit / open)",
					modal: pct(modal.submits, modal.opens),
					page: pct(page.submits, page.opens)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
					label: "Envios com endereço confirmado",
					modal: `${modal.addressConfirmed} (${pct(modal.addressConfirmed, modal.submits)})`,
					page: `${page.addressConfirmed} (${pct(page.addressConfirmed, page.submits)})`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
					label: "Envios com bairro/GPS confirmado",
					modal: `${modal.gpsConfirmed} (${pct(modal.gpsConfirmed, modal.submits)})`,
					page: `${page.gpsConfirmed} (${pct(page.gpsConfirmed, page.submits)})`
				})
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Proporção de origem do endereço (quiz_geo_*)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Como o cliente preencheu cidade/bairro: GPS aceito, fallback por IP, ou digitação manual. Quanto mais GPS/IP, menos atrito no funil."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GeoBar, {
							title: "OrcamentoQuiz (/orcamento)",
							data: geo.orcamento,
							total: geo.totalOrc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-border/40" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GeoBar, {
							title: "Demais superfícies (modal, hero, banner)",
							data: geo.other,
							total: geo.totalOther
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground mt-4",
				children: [
					"Observação: dados são locais por dispositivo. Para visão global, cruzar com GA4 (eventos ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "whatsapp_quiz_open" }),
					" e ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "whatsapp_quiz_submit" }),
					") filtrando por ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "surface" }),
					"."
				]
			})
		]
	})] });
};
var SplitComponent = QuizVsModalPanel;
//#endregion
export { SplitComponent as component };
