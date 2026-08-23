import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, Sn as Eye, Y as RefreshCw, c as WandSparkles } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, s as DialogTrigger, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { t as ARTICLES } from "./blogArticles-YEYIT_CP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/article-assets-D2CgKvXo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PUBLIC_URL = (path) => `https://vylpjfshosvsyntqwbmc.supabase.co/storage/v1/object/public/article-assets/${path}`;
var INFORMATICA_SLUGS = () => ARTICLES.filter((a) => /inform|wifi|notebook|backup|virus|hardware|formata|recupera|suporte/i.test(`${a.category} ${a.slug}`)).map((a) => a.slug);
var ArticleAssetsPanel = () => {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [filter, setFilter] = (0, import_react.useState)("");
	const [prefix, setPrefix] = (0, import_react.useState)("");
	const [threshold, setThreshold] = (0, import_react.useState)(40);
	const [minMargin, setMinMargin] = (0, import_react.useState)(10);
	const load = async () => {
		setLoading(true);
		const { data, error } = await supabase.from("article_assets").select("*").order("updated_at", { ascending: false }).limit(500);
		if (error) toast.error(error.message);
		setRows(data || []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const runMatcher = async (dryRun = false) => {
		setRunning(true);
		try {
			const slugs = INFORMATICA_SLUGS();
			const { data, error } = await invokeFunction("match-article-assets", { body: {
				slugs,
				prefix: prefix || void 0,
				dryRun,
				threshold,
				minMargin
			} });
			if (error) throw error;
			toast.success(`${data?.matched ?? 0}/${data?.total ?? 0} arquivos mapeados`);
			if (!dryRun) await load();
		} catch (e) {
			toast.error(e.message || "Erro ao executar matcher");
		} finally {
			setRunning(false);
		}
	};
	const previewBySlug = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const r of rows) {
			if (!r.matched_slug) continue;
			if (!map.has(r.matched_slug)) map.set(r.matched_slug, []);
			map.get(r.matched_slug).push(r);
		}
		return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
	}, [rows]);
	const filtered = (0, import_react.useMemo)(() => {
		const f = filter.toLowerCase();
		if (!f) return rows;
		return rows.filter((r) => [
			r.file_path,
			r.matched_slug,
			r.status,
			r.folder
		].some((v) => (v || "").toLowerCase().includes(f)));
	}, [rows, filter]);
	const stats = (0, import_react.useMemo)(() => {
		const matched = rows.filter((r) => r.matched_slug).length;
		return {
			total: rows.length,
			matched,
			unmatched: rows.length - matched
		};
	}, [rows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container mx-auto p-6 max-w-7xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Anexos de Posts | Admin" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold mb-2",
				children: "Mapeamento de Anexos → Posts (Informática)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground mb-6",
				children: [
					"Lê o bucket ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "article-assets" }),
					", infere o post correto por nome do arquivo, pasta e tamanho."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-4 mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border rounded p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Total"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold",
							children: stats.total
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border rounded p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Mapeados"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-green-600",
							children: stats.matched
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border rounded p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Sem match"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-amber-600",
							children: stats.unmatched
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 mb-4 items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Pasta (prefix opcional)",
						value: prefix,
						onChange: (e) => setPrefix(e.target.value),
						className: "max-w-xs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Score≥"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							max: 200,
							value: threshold,
							onChange: (e) => setThreshold(Number(e.target.value) || 0),
							className: "w-20"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Margem≥"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							max: 100,
							value: minMargin,
							onChange: (e) => setMinMargin(Number(e.target.value) || 0),
							className: "w-20"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => runMatcher(false),
						disabled: running,
						className: "gap-2",
						children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-4 w-4" }), "Escanear & mapear"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => runMatcher(true),
						disabled: running,
						className: "gap-2",
						children: "Simular (dry-run)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), " Pré-visualizar por post"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-4xl max-h-[85vh] overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Pré-visualização: imagens mapeadas por post" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [previewBySlug.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Nenhuma imagem mapeada ainda."
							}), previewBySlug.map(([slug, assets]) => {
								const article = ARTICLES.find((a) => a.slug === slug);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border rounded p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-sm mb-1",
											children: article?.title || slug
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground mb-2",
											children: [
												"/blog/",
												slug,
												" · ",
												assets.length,
												" arquivo(s)"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
											children: assets.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: PUBLIC_URL(a.file_path),
												target: "_blank",
												rel: "noreferrer",
												className: "block border rounded overflow-hidden hover:opacity-80",
												title: `score ${a.match_score}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: PUBLIC_URL(a.file_path),
													alt: a.file_name,
													loading: "lazy",
													className: "w-full h-24 object-cover bg-muted",
													onError: (e) => {
														e.currentTarget.src = "/blog/placeholder.svg";
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-1 text-[10px] truncate",
													children: a.file_name
												})]
											}, a.id))
										})
									]
								}, slug);
							})]
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: load,
						disabled: loading,
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), " Recarregar"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Filtrar...",
						value: filter,
						onChange: (e) => setFilter(e.target.value),
						className: "max-w-xs ml-auto"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border rounded overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-2",
								children: "Arquivo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-2",
								children: "Pasta"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-2",
								children: "Tamanho"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-2",
								children: "Slug"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-2",
								children: "Score"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-2",
								children: "Status"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-2 font-mono text-xs",
								children: r.file_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-2 text-xs text-muted-foreground",
								children: r.folder || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-2 text-xs",
								children: r.file_size ? `${(r.file_size / 1024).toFixed(1)} KB` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-2 text-xs",
								children: r.matched_slug || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-600",
									children: "—"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-2 text-xs",
								children: r.match_score ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-2 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2 py-0.5 rounded text-[10px] ${r.matched_slug ? "bg-green-500/15 text-green-700" : "bg-amber-500/15 text-amber-700"}`,
									children: r.status
								})
							})
						]
					}, r.id)), filtered.length === 0 && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						colSpan: 6,
						className: "p-6 text-center text-muted-foreground",
						children: [
							"Nenhum registro. Envie arquivos ao bucket ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "article-assets" }),
							" e clique em “Escanear & mapear”."
						]
					}) })] })]
				})
			})
		]
	});
};
var SplitComponent = ArticleAssetsPanel;
//#endregion
export { SplitComponent as component };
