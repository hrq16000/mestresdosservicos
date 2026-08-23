import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, P as ShieldCheck, V as Search, Y as RefreshCw, on as Gauge, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/os-audit-BMRdP1gA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RANGES = [
	{
		key: "24",
		label: "24 horas"
	},
	{
		key: "168",
		label: "7 dias"
	},
	{
		key: "720",
		label: "30 dias"
	}
];
var fmt = (iso) => new Date(iso).toLocaleString("pt-BR");
var OsAuditPanel = () => {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [range, setRange] = (0, import_react.useState)("168");
	const [q, setQ] = (0, import_react.useState)("");
	const load = async () => {
		setLoading(true);
		const since = (/* @__PURE__ */ new Date(Date.now() - Number(range) * 36e5)).toISOString();
		const { data, error } = await supabase.from("os_lookup_audit").select("*").gte("created_at", since).order("created_at", { ascending: false }).limit(1e3);
		if (error) console.error("[os-audit]", error);
		setRows(data ?? []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [range]);
	const filtered = (0, import_react.useMemo)(() => {
		const t = q.trim().toLowerCase();
		if (!t) return rows;
		return rows.filter((r) => r.phone_masked.toLowerCase().includes(t) || (r.ip_address ?? "").toLowerCase().includes(t) || r.protocols.join(" ").toLowerCase().includes(t) || r.outcome.toLowerCase().includes(t));
	}, [rows, q]);
	const stats = (0, import_react.useMemo)(() => {
		const total = rows.length;
		const notFound = rows.filter((r) => r.outcome === "not_found").length;
		const errors = rows.filter((r) => r.outcome !== "ok" && r.outcome !== "not_found").length;
		const withMedia = rows.filter((r) => r.viewed_fields.includes("anexos")).length;
		const durations = rows.map((r) => r.duration_ms ?? 0).filter(Boolean).sort((a, b) => a - b);
		const p95 = durations.length ? durations[Math.floor(durations.length * .95) - 1] ?? durations[durations.length - 1] : 0;
		const avg = durations.length ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : 0;
		const hours = Number(range);
		return {
			total,
			perHour: hours ? (total / hours).toFixed(1) : "0",
			notFoundPct: total ? Math.round(notFound / total * 100) : 0,
			errors,
			withMedia,
			avg,
			p95,
			slaBreaches: durations.filter((d) => d > 3e3).length
		};
	}, [rows, range]);
	/** Distribuição por dia para leitura rápida de picos/abusos. */
	const byDay = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		rows.forEach((r) => {
			const d = new Date(r.created_at).toLocaleDateString("pt-BR");
			map.set(d, (map.get(d) ?? 0) + 1);
		});
		const entries = Array.from(map.entries()).reverse();
		return {
			entries,
			max: Math.max(1, ...entries.map(([, n]) => n))
		};
	}, [rows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Auditoria — consultas públicas de OS · Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto px-4 py-8 max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: "/admin",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-1" }), " Admin"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: load,
						variant: "outline",
						size: "sm",
						disabled: loading,
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1",
							children: "Recarregar"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold mb-1",
					children: "Auditoria de consultas públicas de OS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-5",
					children: [
						"Cada linha é uma consulta feita em ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-xs",
							children: "/status-os"
						}),
						" com aceite LGPD. Telefones são gravados mascarados; nenhum dado sensível do cliente é exibido aqui."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 mb-4",
					children: [RANGES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRange(r.key),
						className: `min-h-9 rounded-full border px-3 text-xs font-medium ${range === r.key ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`,
						children: r.label
					}, r.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative ml-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Buscar por IP, protocolo, telefone…",
							"aria-label": "Buscar nas consultas auditadas",
							className: "h-9 w-64 max-w-full rounded-md border border-border bg-background pl-8 pr-3 text-sm"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6",
					children: [
						{
							l: "Consultas",
							v: String(stats.total),
							s: `${stats.perHour}/h`,
							I: ShieldCheck
						},
						{
							l: "Sem resultado",
							v: `${stats.notFoundPct}%`,
							s: `${stats.errors} erro(s)`,
							I: TriangleAlert
						},
						{
							l: "Latência média",
							v: `${stats.avg} ms`,
							s: `p95 ${stats.p95} ms`,
							I: Gauge
						},
						{
							l: "Acima de 3s (SLA)",
							v: String(stats.slaBreaches),
							s: `${stats.withMedia} com anexos`,
							I: Gauge
						}
					].map(({ l, v, s, I }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, {
										className: "h-3.5 w-3.5",
										"aria-hidden": true
									}),
									" ",
									l
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold text-primary leading-none",
								children: v
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-1",
								children: s
							})
						]
					}, l))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-border bg-card p-4 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold mb-3",
						children: "Consultas por dia"
					}), byDay.entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Sem dados no período."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5",
						children: byDay.entries.map(([day, n]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-20 shrink-0 text-muted-foreground",
									children: day
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-2.5 rounded bg-primary",
									style: { width: `${n / byDay.max * 100}%` }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: n
								})
							]
						}, day))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-xl border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
								className: "sr-only",
								children: "Consultas públicas de OS auditadas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-muted/50 text-left",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
									"Data/hora",
									"Telefone",
									"IP",
									"Protocolos",
									"Dados exibidos",
									"Resultado",
									"ms"
								].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									className: "px-3 py-2 font-semibold whitespace-nowrap",
									children: h
								}, h)) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 whitespace-nowrap",
										children: fmt(r.created_at)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 whitespace-nowrap",
										children: r.phone_masked
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 whitespace-nowrap",
										children: r.ip_address ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: r.protocols.join(", ") || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: r.viewed_fields.join(", ") || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 whitespace-nowrap",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `rounded-full px-2 py-0.5 ${r.outcome === "ok" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"}`,
											children: r.outcome
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: r.duration_ms ?? "—"
									})
								]
							}, r.id)), !loading && filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "px-3 py-6 text-center text-muted-foreground",
								children: "Nenhuma consulta no período/filtro."
							}) })] })
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = OsAuditPanel;
//#endregion
export { SplitComponent as component };
