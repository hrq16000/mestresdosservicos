import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { On as Download, S as Trash2, Y as RefreshCw, cn as Funnel, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as getFrontendErrors, t as clearFrontendErrors } from "./errorMonitor-DI1mZmHl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/runtime-errors-BYrUaqQS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Erros vindos de boundaries de tooltip recebem esta marcação no log. */
var TOOLTIP_TAG = "[TooltipProvider]";
var isTooltip = (r) => r.message.includes(TOOLTIP_TAG) || /tooltip/i.test(r.componentStack ?? "") || /tooltip/i.test(r.stack ?? "");
function RuntimeErrorsPanel() {
	const [records, setRecords] = (0, import_react.useState)([]);
	const [routeFilter, setRouteFilter] = (0, import_react.useState)("");
	const [onlyTooltip, setOnlyTooltip] = (0, import_react.useState)(false);
	const load = () => setRecords([...getFrontendErrors()].reverse());
	(0, import_react.useEffect)(load, []);
	const filtered = (0, import_react.useMemo)(() => records.filter((r) => {
		if (onlyTooltip && !isTooltip(r)) return false;
		if (routeFilter && !(r.route ?? "").toLowerCase().includes(routeFilter.toLowerCase())) return false;
		return true;
	}), [
		records,
		routeFilter,
		onlyTooltip
	]);
	const routes = (0, import_react.useMemo)(() => Array.from(new Set(records.map((r) => r.route ?? "—"))).sort(), [records]);
	/** Exporta os registros filtrados (com stack) em CSV para auditoria rápida. */
	const exportCsv = () => {
		const esc = (v) => `"${String(v ?? "").replace(/"/g, "\"\"")}"`;
		const csv = [[
			"data",
			"rota",
			"tipo",
			"tooltip",
			"mensagem",
			"stack",
			"componentStack",
			"url"
		], ...filtered.map((r) => [
			r.timestamp ?? "",
			r.route ?? "",
			r.type ?? "",
			isTooltip(r) ? "sim" : "nao",
			r.message,
			r.stack ?? "",
			r.componentStack ?? "",
			r.url ?? ""
		])].map((row) => row.map(esc).join(",")).join("\n");
		const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
		const a = document.createElement("a");
		a.href = URL.createObjectURL(blob);
		a.download = `runtime-errors-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(a.href);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Runtime errors | Admin Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			id: "main-content",
			className: "bg-background min-h-[80vh]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container py-8 max-w-6xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						className: "mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: "/admin",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-2" }), "Voltar ao painel"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl md:text-3xl font-bold mb-1",
						children: "Últimos runtime errors"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground mb-6",
						children: [
							"Registros locais deste navegador (últimos 25), com stack trace, rota e marcação",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "text-xs",
								children: TOOLTIP_TAG
							}),
							" para falhas de tooltip."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
										className: "h-4 w-4 text-muted-foreground",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: routeFilter,
										onChange: (e) => setRouteFilter(e.target.value),
										placeholder: "Filtrar por rota (ex.: /facilities)",
										className: "w-64",
										"aria-label": "Filtrar por rota",
										list: "rotas-com-erro"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
										id: "rotas-com-erro",
										children: routes.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: r }, r))
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: onlyTooltip ? "default" : "outline",
								size: "sm",
								onClick: () => setOnlyTooltip((v) => !v),
								children: ["Somente ", TOOLTIP_TAG]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: exportCsv,
								disabled: filtered.length === 0,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-2" }), "Exportar CSV"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: load,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-2" }), "Atualizar"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => {
									clearFrontendErrors();
									load();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 mr-2" }), "Limpar"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-muted-foreground",
								children: [
									filtered.length,
									" de ",
									records.length,
									" registros"
								]
							})
						]
					}),
					filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground border border-border/60 rounded-xl p-8 text-center",
						children: "Nenhum erro registrado com os filtros atuais."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-4",
						children: filtered.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-xl border border-border/60 bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 mb-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded bg-destructive/10 text-destructive px-2 py-0.5 font-semibold",
											children: r.type
										}),
										isTooltip(r) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded bg-secondary/20 text-foreground px-2 py-0.5 font-semibold",
											children: TOOLTIP_TAG
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: new Date(r.timestamp).toLocaleString("pt-BR")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: ["rota: ", r.route || "—"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: ["release: ", r.release ?? "—"]
										}),
										r.device?.viewport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: ["viewport: ", r.device.viewport]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium text-foreground mb-2 break-words",
									children: r.message
								}),
								(r.stack || r.componentStack) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "text-sm text-primary cursor-pointer",
									children: "Ver stack trace"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
									className: "mt-2 text-xs bg-muted/50 rounded p-3 overflow-auto max-h-72 whitespace-pre-wrap",
									children: [r.stack, r.componentStack ? `\n\n--- component stack ---\n${r.componentStack}` : ""]
								})] })
							]
						}, `${r.timestamp}-${i}`))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
}
var SplitComponent = RuntimeErrorsPanel;
//#endregion
export { SplitComponent as component };
