import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, Hn as CircleCheck, X as RefreshCcw, dr as BellRing, x as TriangleAlert, zn as CircleX } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-GGPKZsFE.mjs";
import { t as Footer } from "./Footer-CjA3lCNb.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SitemapStatusPanel-6_whkJex.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_UI = {
	healthy: {
		label: "Healthy",
		icon: CircleCheck,
		cls: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
	},
	degraded: {
		label: "Degraded",
		icon: TriangleAlert,
		cls: "bg-amber-500/15 text-amber-600 border-amber-500/30"
	},
	unhealthy: {
		label: "Unhealthy",
		icon: CircleX,
		cls: "bg-destructive/15 text-destructive border-destructive/30"
	}
};
var SitemapStatusPanel = () => {
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [history, setHistory] = (0, import_react.useState)([]);
	const loadHistory = (0, import_react.useCallback)(async () => {
		const { data: rows, error } = await supabase.from("seo_health_runs").select("id, created_at, status, sitemap_urls, failed_critical, failed_minor, checks, source").order("created_at", { ascending: false }).limit(20);
		if (!error && rows) setHistory(rows);
	}, []);
	const run = (0, import_react.useCallback)(async (silent) => {
		setLoading(true);
		try {
			const { data: res, error } = await invokeFunction("sitemap-status", { body: { silent } });
			if (error) throw error;
			setData(res);
			if (!silent) toast.success("Verificação concluída");
			loadHistory();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Falha ao verificar status");
		} finally {
			setLoading(false);
		}
	}, [loadHistory]);
	(0, import_react.useEffect)(() => {
		run(true);
		loadHistory();
	}, [run, loadHistory]);
	const ui = data ? STATUS_UI[data.status] : null;
	const StatusIcon = ui?.icon ?? LoaderCircle;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Sitemap Status | Painel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex, nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "container mx-auto px-4 py-10 max-w-5xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl font-bold",
							children: "Sitemap Status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-sm",
							children: "Saúde de sitemaps, robots e IndexNow com alerta em Slack, PagerDuty e e-mail/WhatsApp."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => run(false),
							disabled: loading,
							children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "h-4 w-4 mr-2" }), "Verificar agora"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							className: "pb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								className: "flex items-center gap-2 text-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusIcon, { className: `h-5 w-5 ${loading && !data ? "animate-spin" : ""}` }), "Status geral"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "space-y-3",
							children: data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: ui.cls,
										children: ui.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-muted-foreground",
										children: [
											new Date(data.checkedAt).toLocaleString("pt-BR"),
											" · ",
											data.site
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gate IndexNow:" }),
										" ",
										data.indexnow.ok ? `chave ${data.indexnow.file} respondendo 200 — gate liberado` : `chave ${data.indexnow.file} indisponível (HTTP ${data.indexnow.status}) — status nunca fica healthy`
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2 text-xs",
									children: [
										"slack",
										"pagerduty",
										"email"
									].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										variant: data.channels[k] ? "default" : "secondary",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-3 w-3 mr-1" }),
											k,
											": ",
											data.channels[k] ? "ativo" : "não configurado"
										]
									}, k))
								}),
								data.alerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: ["Alertas: ", data.alerts.join(" · ")]
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Carregando verificação…"
							})
						})]
					}),
					data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						className: "pb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-lg",
							children: "Verificações"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Recurso" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Tipo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Resultado" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: data.checks.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-mono text-xs",
							children: c.target
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: c.critical ? "default" : "secondary",
							children: c.critical ? "crítico" : "secundário"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: c.ok ? "text-emerald-600" : "text-destructive",
							children: [
								c.ok ? "OK" : "FALHA",
								" · ",
								c.detail
							]
						})
					] }, c.target)) })] }) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							className: "pb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-lg",
								children: "Histórico de execuções"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Nenhuma execução registrada ainda. As verificações automáticas rodam a cada hora."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Quando" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Origem" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "URLs" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Falhas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Detalhe" })
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: history.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "whitespace-nowrap text-xs",
								children: new Date(h.created_at).toLocaleString("pt-BR")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: STATUS_UI[h.status]?.cls,
								children: STATUS_UI[h.status]?.label ?? h.status
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-xs",
								children: h.source === "auto" ? "automática" : "manual"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-xs",
								children: h.sitemap_urls
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "text-xs",
								children: [
									h.failed_critical,
									" crít. · ",
									h.failed_minor,
									" sec."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-xs text-muted-foreground max-w-[22rem] truncate",
								children: (h.checks ?? []).map((c) => `${c.target} (${c.detail})`).join(" · ") || "sem falhas"
							})
						] }, h.id)) })] }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground mt-6",
						children: [
							"Configuração de canais: adicione os segredos ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "SLACK_ALERT_WEBHOOK_URL" }),
							",",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "PAGERDUTY_ROUTING_KEY" }),
							" e ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "ADMIN_NOTIFICATION_EMAIL" }),
							" no backend.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/admin/seo-status",
								className: "underline",
								children: "Ver painel de SEO"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
//#endregion
export { SitemapStatusPanel as t };
