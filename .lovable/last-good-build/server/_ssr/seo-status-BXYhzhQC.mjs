import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Cn as ExternalLink, Ft as LoaderCircle, Hn as CircleCheck, V as Search, Wn as CircleAlert, X as RefreshCcw, Xt as History, dn as Flame, qt as Image, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seo-status-BXYhzhQC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REPORT_URL = "/reports/social-report-v2.json";
var THUMB_BASE = "/reports/";
var statusBadge = (s) => {
	if (s === "ok") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		className: "bg-green-500/15 text-green-700",
		children: "OK"
	});
	if (s === "warn") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "secondary",
		className: "bg-amber-500/15 text-amber-700",
		children: "Atenção"
	});
	if (s === "error") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "destructive",
		children: "Erro"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		children: "sem HTML"
	});
};
var SocialPreviewsSection = () => {
	const [report, setReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [limit, setLimit] = (0, import_react.useState)(24);
	const load = async () => {
		setLoading(true);
		setError(null);
		try {
			const r = await fetch(`${REPORT_URL}?t=${Date.now()}`, { cache: "no-store" });
			if (!r.ok) throw new Error(`HTTP ${r.status}`);
			const j = await r.json();
			setReport(j);
		} catch (e) {
			setError(e?.message || "Falha ao carregar relatório");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		if (!report) return [];
		const q = filter.trim().toLowerCase();
		return report.rows.filter((r) => {
			if (statusFilter !== "all" && r.status !== statusFilter) return false;
			if (!q) return true;
			return r.path.toLowerCase().includes(q) || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q);
		});
	}, [
		report,
		filter,
		statusFilter
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "mb-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "flex items-center justify-between gap-2 flex-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-5 h-5 text-secondary" }), "Previews sociais (og:image / twitter:image / favicon)"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/reports/social-report-v2.html",
						target: "_blank",
						rel: "noopener",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 mr-1" }), " Relatório completo"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: load,
					variant: "outline",
					size: "sm",
					disabled: loading,
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin mr-1" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "w-3 h-3 mr-1" }), "Recarregar"]
				})]
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-sm text-muted-foreground flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), " Carregando relatório…"]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-sm text-destructive flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4" }),
					" ",
					error,
					". Rode ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "font-mono",
						children: "bun run report:social:v2"
					}),
					" para gerar."
				]
			}),
			report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded border p-2 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold",
								children: report.summary.total
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase text-muted-foreground",
								children: "Rotas"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded border p-2 text-center bg-green-500/5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-green-700",
								children: report.summary.ok
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase text-muted-foreground",
								children: "OK"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded border p-2 text-center bg-amber-500/5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-amber-700",
								children: report.summary.warn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase text-muted-foreground",
								children: "Atenção"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded border p-2 text-center bg-destructive/5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-destructive",
								children: report.summary.error
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase text-muted-foreground",
								children: "Erro"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded border p-2 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold",
								children: report.summary.uniqueOgImages
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase text-muted-foreground",
								children: "og únicos"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 mb-4 items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: filter,
							onChange: (e) => setFilter(e.target.value),
							placeholder: "Filtrar por rota, título, descrição…",
							className: "h-8 max-w-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1",
							children: [
								"all",
								"error",
								"warn",
								"ok"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: statusFilter === s ? "default" : "outline",
								onClick: () => setStatusFilter(s),
								className: "h-8",
								children: s === "all" ? "Todas" : s.toUpperCase()
							}, s))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground ml-auto",
							children: ["Gerado: ", new Date(report.summary.generatedAt).toLocaleString("pt-BR")]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: filtered.slice(0, limit).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-lg border bg-card overflow-hidden flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "aspect-[1.91/1] bg-muted relative",
							children: [r.thumb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: THUMB_BASE + r.thumb,
								alt: r.ogAlt || r.title,
								loading: "lazy",
								className: "w-full h-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 flex items-center justify-center text-muted-foreground text-xs",
								children: "sem preview"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-2 right-2",
								children: statusBadge(r.status)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 flex flex-col gap-1.5 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] font-mono text-muted-foreground truncate",
									children: (r.canonical || r.ogUrl || r.path).replace(/^https?:\/\//, "")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-sm leading-snug line-clamp-2",
									children: r.title || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "sem og:title"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground line-clamp-2",
									children: r.description || "sem og:description"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-1 mt-1",
									children: [
										r.width && r.height && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											variant: "outline",
											className: "text-[10px]",
											children: [
												r.width,
												"×",
												r.height
											]
										}),
										r.bytes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											variant: "outline",
											className: "text-[10px]",
											children: [(r.bytes / 1024).toFixed(0), "KB"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											variant: "outline",
											className: `text-[10px] ${r.twitterCard === "summary_large_image" ? "text-green-700" : "text-amber-700"}`,
											children: ["tw:", r.twitterCard || "—"]
										}),
										r.ogAlt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											className: "text-[10px] text-green-700",
											children: "alt"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											className: "text-[10px] text-amber-700",
											children: "sem alt"
										})
									]
								}),
								r.issues.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "text-[11px] cursor-pointer text-destructive",
										children: [r.issues.length, " issue(s)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1 space-y-0.5",
										children: r.issues.map((i, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: `text-[10px] ${i.level === "error" ? "text-destructive" : "text-amber-700"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: i.code }),
												" — ",
												i.msg
											]
										}, k))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: r.path,
									target: "_blank",
									rel: "noopener",
									className: "text-[11px] text-primary hover:underline mt-auto inline-flex items-center gap-1",
									children: ["Abrir rota ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
								})
							]
						})]
					}, r.path))
				}),
				filtered.length > limit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => setLimit((n) => n + 24),
						children: [
							"Carregar mais (",
							filtered.length - limit,
							" restantes)"
						]
					})
				}),
				filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground text-center py-6",
					children: "Nenhuma rota corresponde ao filtro."
				})
			] })
		] })]
	});
};
var SITE = "https://www.mestredosservicos.com.br";
var SITEMAPS = [
	"/sitemap-index.xml",
	"/sitemap.xml",
	"/sitemap-services.xml",
	"/sitemap-locations.xml",
	"/sitemap-neighborhoods.xml",
	"/sitemap-blog.xml",
	"/sitemap-tecnicos.xml",
	"/sitemap-tecnicos-bairros.xml",
	"/sitemap-interfones.xml",
	"/sitemap-hidraulica.xml",
	"/sitemap-eletronicos.xml",
	"/sitemap-construcao.xml",
	"/sitemap-premium.xml",
	"/sitemap-marcas-silos.xml",
	"/sitemap-servicos-cidade.xml",
	"/sitemap-capitais.xml"
];
var VALIDATE_ROUTES = [
	"/",
	"/interfones",
	"/interfones/curitiba",
	"/interfones/curitiba/batel",
	"/hidraulica",
	"/hidraulica/curitiba",
	"/hidraulica/curitiba/batel",
	"/tecnicos/eletricista/batel-curitiba",
	"/tecnicos/encanador/agua-verde-curitiba",
	"/blog"
];
var REINDEX_HISTORY_KEY = "mds_seo_reindex_history_v1";
var REINDEX_HISTORY_MAX = 20;
var SITEMAP_FRESH_WARN_DAYS = 14;
function fmtBytes(n) {
	if (!n) return "—";
	if (n < 1024) return `${n} B`;
	if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
	return `${(n / 1024 / 1024).toFixed(2)} MB`;
}
function daysSince(iso) {
	if (!iso) return void 0;
	const t = Date.parse(iso);
	if (isNaN(t)) return void 0;
	return Math.floor((Date.now() - t) / 864e5);
}
function loadHistory() {
	try {
		const raw = localStorage.getItem(REINDEX_HISTORY_KEY);
		if (!raw) return [];
		return JSON.parse(raw);
	} catch {
		return [];
	}
}
function pushHistory(run) {
	const next = [run, ...loadHistory()].slice(0, REINDEX_HISTORY_MAX);
	try {
		localStorage.setItem(REINDEX_HISTORY_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
async function fetchSitemap(url) {
	try {
		const r = await fetch(url, { cache: "no-store" });
		if (!r.ok) return {
			url,
			status: "error",
			error: `HTTP ${r.status}`
		};
		const text = await r.text();
		const urlCount = (text.match(/<loc>/g) || []).length;
		const lastmod = Array.from(text.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map((m) => m[1]).sort().slice(-1)[0];
		return {
			url,
			status: "ok",
			urlCount,
			lastmod,
			size: text.length,
			ageDays: daysSince(lastmod)
		};
	} catch (e) {
		return {
			url,
			status: "error",
			error: e?.message || "fetch failed"
		};
	}
}
async function validateRoute(route) {
	try {
		const r = await fetch(route, { cache: "no-store" });
		if (!r.ok) return {
			route,
			status: "error",
			schemas: [],
			notes: [`HTTP ${r.status}`]
		};
		const html = await r.text();
		const ldMatches = Array.from(html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi));
		const schemas = [];
		const notes = [];
		for (const m of ldMatches) try {
			const data = JSON.parse(m[1].trim());
			const items = Array.isArray(data) ? data : [data];
			for (const it of items) {
				if (it?.["@type"]) schemas.push(String(it["@type"]));
				if (it?.["@graph"]) {
					for (const g of it["@graph"]) if (g?.["@type"]) schemas.push(String(g["@type"]));
				}
			}
		} catch {
			notes.push("JSON-LD inválido");
		}
		const hasTitle = !!html.match(/<title>[^<]+<\/title>/i);
		const hasDesc = !!html.match(/<meta[^>]+name=["']description["']/i);
		const hasCanonical = !!html.match(/<link[^>]+rel=["']canonical["']/i);
		const hasOg = !!html.match(/<meta[^>]+property=["']og:image["']/i);
		const hasTwitter = !!html.match(/<meta[^>]+name=["']twitter:image["']/i);
		if (!hasTitle) notes.push("sem <title>");
		if (!hasDesc) notes.push("sem meta description");
		if (!hasCanonical) notes.push("sem canonical");
		if (!hasOg) notes.push("sem og:image");
		if (!hasTwitter) notes.push("sem twitter:image");
		if (schemas.length === 0) notes.push("nenhum JSON-LD estático (injetado via React)");
		return {
			route,
			status: !hasTitle || !hasDesc || !hasCanonical ? "error" : notes.length > 0 ? "warn" : "ok",
			schemas,
			notes,
			hasOg,
			hasTwitter,
			hasCanonical
		};
	} catch (e) {
		return {
			route,
			status: "error",
			schemas: [],
			notes: [e?.message || "erro"]
		};
	}
}
function buildPriorities(sitemaps, routes, history) {
	const out = [];
	for (const s of sitemaps) if (s.status === "error") out.push({
		level: "high",
		area: "Sitemap",
		msg: `Falha ao carregar (${s.error || "erro"})`,
		target: s.url
	});
	else if (s.urlCount === 0) out.push({
		level: "medium",
		area: "Sitemap",
		msg: "Sitemap sem <loc>",
		target: s.url
	});
	else if (s.ageDays !== void 0 && s.ageDays > SITEMAP_FRESH_WARN_DAYS) out.push({
		level: "low",
		area: "Sitemap",
		msg: `lastmod com ${s.ageDays} dias`,
		target: s.url
	});
	for (const r of routes) if (r.status === "error") out.push({
		level: "high",
		area: "Rota",
		msg: `HTML quebrado/incompleto · ${r.notes[0] || ""}`,
		target: r.route
	});
	else if (r.status === "warn") {
		const critical = r.notes.find((n) => /og:image|twitter:image|canonical|description|title/.test(n));
		if (critical) out.push({
			level: "medium",
			area: "Rota",
			msg: critical,
			target: r.route
		});
	}
	const lastRun = history[0];
	if (!lastRun) out.push({
		level: "low",
		area: "Reindex",
		msg: "Nenhum disparo de IndexNow registrado"
	});
	else {
		const days = Math.floor((Date.now() - lastRun.at) / 864e5);
		if (days >= 7) out.push({
			level: "medium",
			area: "Reindex",
			msg: `Último IndexNow há ${days} dias`
		});
		if (!lastRun.ok) out.push({
			level: "high",
			area: "Reindex",
			msg: `Último IndexNow falhou: ${lastRun.error || "—"}`
		});
	}
	const rank = {
		high: 0,
		medium: 1,
		low: 2
	};
	return out.sort((a, b) => rank[a.level] - rank[b.level]);
}
var SeoStatusPanel = () => {
	const [sitemaps, setSitemaps] = (0, import_react.useState)(SITEMAPS.map((url) => ({
		url,
		status: "loading"
	})));
	const [routes, setRoutes] = (0, import_react.useState)([]);
	const [reindexing, setReindexing] = (0, import_react.useState)(false);
	const [validating, setValidating] = (0, import_react.useState)(false);
	const [lastRun, setLastRun] = (0, import_react.useState)(null);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [routeFilter, setRouteFilter] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setHistory(loadHistory());
		refreshSitemaps();
	}, []);
	const refreshSitemaps = async () => {
		setSitemaps(SITEMAPS.map((url) => ({
			url,
			status: "loading"
		})));
		const results = await Promise.all(SITEMAPS.map(fetchSitemap));
		setSitemaps(results);
		setLastRun((/* @__PURE__ */ new Date()).toLocaleString("pt-BR"));
	};
	const runValidation = async () => {
		setValidating(true);
		setRoutes(VALIDATE_ROUTES.map((route) => ({
			route,
			status: "loading",
			schemas: [],
			notes: []
		})));
		const results = [];
		for (const r of VALIDATE_ROUTES) {
			results.push(await validateRoute(r));
			setRoutes([...results, ...VALIDATE_ROUTES.slice(results.length).map((route) => ({
				route,
				status: "loading",
				schemas: [],
				notes: []
			}))]);
		}
		setRoutes(results);
		setValidating(false);
	};
	const triggerReindex = async (paths = VALIDATE_ROUTES) => {
		setReindexing(true);
		try {
			const { error } = await supabase.functions.invoke("indexnow-ping", { body: { paths } });
			if (error) throw error;
			toast.success(`IndexNow disparado para ${paths.length} URLs`);
			setHistory(pushHistory({
				at: Date.now(),
				count: paths.length,
				ok: true,
				paths
			}));
		} catch (e) {
			const msg = e?.message || "Falha ao disparar IndexNow";
			toast.error(msg);
			setHistory(pushHistory({
				at: Date.now(),
				count: paths.length,
				ok: false,
				error: msg,
				paths
			}));
		} finally {
			setReindexing(false);
		}
	};
	const totalUrls = sitemaps.reduce((s, x) => s + (x.urlCount || 0), 0);
	const okCount = sitemaps.filter((s) => s.status === "ok").length;
	const priorities = (0, import_react.useMemo)(() => buildPriorities(sitemaps, routes, history), [
		sitemaps,
		routes,
		history
	]);
	const highCount = priorities.filter((p) => p.level === "high").length;
	const medCount = priorities.filter((p) => p.level === "medium").length;
	const filteredRoutes = (0, import_react.useMemo)(() => {
		if (!routeFilter.trim()) return routes;
		const q = routeFilter.toLowerCase();
		return routes.filter((r) => r.route.toLowerCase().includes(q) || r.schemas.some((s) => s.toLowerCase().includes(q)) || r.notes.some((n) => n.toLowerCase().includes(q)));
	}, [routes, routeFilter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "SEO Status v2 — Painel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto px-4 py-10 max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-3xl font-bold",
						children: ["SEO Status ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-secondary text-base align-middle ml-2",
							children: "v2"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm",
						children: "Painel de prioridades, sitemaps, reindexação (IndexNow/GSC) e validação de JSON-LD por rota."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/admin/seo",
								children: "Voltar ao SEO"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: refreshSitemaps,
							variant: "outline",
							size: "sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "w-4 h-4 mr-1" }), " Atualizar"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid sm:grid-cols-4 gap-4 mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold",
								children: sitemaps.length
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Sitemaps"
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-2xl font-bold",
								children: [
									okCount,
									"/",
									sitemaps.length
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Sitemaps OK"
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold",
								children: totalUrls.toLocaleString("pt-BR")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "URLs totais"
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-2xl font-bold flex items-center gap-2",
								children: [highCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-5 h-5 text-destructive" }), highCount + medCount]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Itens de atenção"
							})]
						}) })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-8 border-secondary/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-secondary" }), "Painel de prioridades"]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: priorities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Tudo limpo. Rode \"Validar rotas\" para checagem completa."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: priorities.slice(0, 12).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									className: p.level === "high" ? "bg-destructive/15 text-destructive" : p.level === "medium" ? "bg-amber-500/15 text-amber-700" : "bg-muted text-muted-foreground",
									variant: "secondary",
									children: p.level.toUpperCase()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono text-muted-foreground min-w-[64px]",
									children: p.area
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex-1",
									children: p.msg
								}),
								p.target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "text-xs text-muted-foreground",
									children: p.target
								})
							]
						}, i))
					}) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sitemaps" }), lastRun && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-normal text-muted-foreground",
							children: ["Última verificação: ", lastRun]
						})]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Sitemap" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "URLs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "Tamanho"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Último lastmod" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "Idade"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: sitemaps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-mono text-xs",
								children: s.url
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
								s.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-muted-foreground" }),
								s.status === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "secondary",
									className: "bg-green-500/15 text-green-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 mr-1" }), "OK"]
								}),
								s.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3 h-3 mr-1" }), s.error]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right",
								children: s.urlCount ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right",
								children: fmtBytes(s.size)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-xs text-muted-foreground",
								children: s.lastmod || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: `text-right text-xs ${s.ageDays !== void 0 && s.ageDays > SITEMAP_FRESH_WARN_DAYS ? "text-amber-700" : "text-muted-foreground"}`,
								children: s.ageDays !== void 0 ? `${s.ageDays}d` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: s.url,
									target: "_blank",
									rel: "noopener",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })
								})
							}) })
						] }, s.url)) })] })
					}) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reindexação (IndexNow + GSC)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => triggerReindex(),
								disabled: reindexing,
								size: "sm",
								children: [
									reindexing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin mr-1" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "w-4 h-4 mr-1" }),
									"Disparar ",
									VALIDATE_ROUTES.length,
									" URLs críticas"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								asChild: true,
								title: "Abre o Search Console para inspecionar manualmente",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `https://search.google.com/search-console?resource_id=${encodeURIComponent(SITE)}`,
									target: "_blank",
									rel: "noopener",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 mr-1" }), " Abrir GSC"]
								})
							})]
						})]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground mb-2",
							children: [
								"Ping de IndexNow para Bing/Yandex. Para Google, use o link do GSC para Inspeção de URL nas rotas críticas. O histórico abaixo fica salvo no navegador (últimos ",
								REINDEX_HISTORY_MAX,
								" disparos)."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1 mb-4",
							children: VALIDATE_ROUTES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: "font-mono text-xs",
								children: r
							}, r))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-4 h-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold",
									children: "Histórico de disparos"
								})]
							}), history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Nenhum disparo registrado neste navegador."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Quando" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										className: "text-right",
										children: "URLs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Detalhe" })
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: history.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "text-xs",
										children: new Date(h.at).toLocaleString("pt-BR")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										className: "bg-green-500/15 text-green-700",
										children: "OK"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "destructive",
										children: "Falhou"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "text-right",
										children: h.count
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "text-xs text-muted-foreground truncate max-w-[320px]",
										children: h.error || h.paths.slice(0, 3).join(", ") + (h.paths.length > 3 ? `, +${h.paths.length - 3}` : "")
									})
								] }, i)) })] })
							})]
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialPreviewsSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center justify-between gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Validação por rota" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: routeFilter,
								onChange: (e) => setRouteFilter(e.target.value),
								placeholder: "Filtrar…",
								className: "text-xs border rounded pl-6 pr-2 py-1 bg-background w-44"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: runValidation,
							disabled: validating,
							size: "sm",
							variant: "outline",
							children: [validating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin mr-1" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 mr-1" }), "Validar rotas"]
						})]
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-3",
					children: [
						"Verifica HTML estático: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }),
						", ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "description" }),
						", ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "canonical" }),
						", ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "og:image" }),
						", ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "twitter:image" }),
						" e blocos ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "JSON-LD" }),
						". Schemas injetados via React (FAQPage, Breadcrumb) só aparecem após hidratação."
					]
				}), routes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Clique em \"Validar rotas\" para começar."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Rota" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Social" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Schemas" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Observações" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filteredRoutes.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-mono text-xs",
							children: r.route
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
							r.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-muted-foreground" }),
							r.status === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "bg-green-500/15 text-green-700",
								children: "OK"
							}),
							r.status === "warn" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "secondary",
								className: "bg-amber-500/15 text-amber-700",
								children: "Atenção"
							}),
							r.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "destructive",
								children: "Erro"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1 flex-wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: r.hasCanonical ? "text-green-700" : "text-destructive",
										children: "canonical"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: r.hasOg ? "text-green-700" : "text-destructive",
										children: "og"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: r.hasTwitter ? "text-green-700" : "text-destructive",
										children: "tw"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: r.schemas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "—"
							}) : r.schemas.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: "text-xs",
								children: s
							}, i))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-xs text-muted-foreground",
							children: r.notes.join(" · ") || "—"
						})
					] }, r.route)) })] })
				})] })] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = SeoStatusPanel;
//#endregion
export { SplitComponent as component };
