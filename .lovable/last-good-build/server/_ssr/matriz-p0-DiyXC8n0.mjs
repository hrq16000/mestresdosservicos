import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { K as RotateCcw, On as Download, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
import { t as Progress } from "./progress-B-5z8ek5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/matriz-p0-DiyXC8n0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "mds:matriz-p0:v1";
var P0_STATUS = [
	"Não iniciado",
	"Em andamento",
	"Bloqueado",
	"Em revisão",
	"Concluído"
];
/** Backlog inicial do P0 da Matriz Mestre (editável na tela). */
var P0_SEED = [
	{
		ordem: 1,
		frente: "SEO técnico",
		etapa: "Reconciliação canônica do cluster de informática",
		entregavel: "Canônicas apontando para /informatica e redirects validados",
		responsavel: "Henrique",
		prazo: "",
		status: "Concluído",
		progresso: 100,
		observacoes: "Registrado em docs/rodada-4i-pr-reconciliacao-seo.md"
	},
	{
		ordem: 2,
		frente: "SEO técnico",
		etapa: "Schemas pendentes (FAQPage no hub Facilities)",
		entregavel: "0 pendências no relatório de schemas por URL",
		responsavel: "",
		prazo: "",
		status: "Em andamento",
		progresso: 40,
		observacoes: "19 pendências mapeadas em docs/relatorio-schemas-bairros-facilities.md"
	},
	{
		ordem: 3,
		frente: "Conteúdo",
		etapa: "Cluster de áudio (micro system, rádio, caixa de som, fontes)",
		entregavel: "Hub /conserto-som-audio + 5 páginas com FAQ e Service",
		responsavel: "",
		prazo: "",
		status: "Concluído",
		progresso: 100,
		observacoes: "Mão de obra a partir de R$ 99,99 padronizada"
	},
	{
		ordem: 4,
		frente: "Conversão",
		etapa: "Paridade de mensagem pré-preenchida em todos os CTAs",
		entregavel: "E2E verde em mobile e desktop por serviço e bairro",
		responsavel: "",
		prazo: "",
		status: "Em andamento",
		progresso: 60,
		observacoes: "Suite e2e/whatsapp-prefill.spec.ts"
	},
	{
		ordem: 5,
		frente: "Performance",
		etapa: "LCP mobile abaixo de 2,5 s nas rotas de maior tráfego",
		entregavel: "Lighthouse mobile ≥ 75 nas top 10 rotas",
		responsavel: "",
		prazo: "",
		status: "Não iniciado",
		progresso: 0,
		observacoes: "Baseline atual: mobile 60"
	},
	{
		ordem: 6,
		frente: "Confiabilidade",
		etapa: "Zero erros de runtime críticos em produção por 7 dias",
		entregavel: "Painel /admin/runtime-errors sem incidentes abertos",
		responsavel: "",
		prazo: "",
		status: "Não iniciado",
		progresso: 0,
		observacoes: ""
	},
	{
		ordem: 7,
		frente: "Prova social",
		etapa: "Manifesto de provas com mídia real por serviço",
		entregavel: "Mínimo de 3 provas reais por pilar de serviço",
		responsavel: "",
		prazo: "",
		status: "Em andamento",
		progresso: 25,
		observacoes: "Sem imagens geradas por IA"
	},
	{
		ordem: 8,
		frente: "B2B",
		etapa: "Funil de facilities com follow-up de leads",
		entregavel: "SLA de resposta registrado em b2b_leads",
		responsavel: "",
		prazo: "",
		status: "Não iniciado",
		progresso: 0,
		observacoes: ""
	}
];
var STATUS_CLASS = {
	"Não iniciado": "bg-muted text-muted-foreground",
	"Em andamento": "bg-primary/10 text-primary",
	Bloqueado: "bg-destructive/10 text-destructive",
	"Em revisão": "bg-secondary/20 text-secondary-foreground",
	Concluído: "bg-primary text-primary-foreground"
};
var withIds = (rows) => rows.map((r) => ({
	...r,
	id: `p0-${r.ordem}`
}));
var csvCell = (v) => `"${String(v).replace(/"/g, "\"\"")}"`;
function buildP0Csv(items) {
	const head = [
		"ordem",
		"frente",
		"etapa",
		"entregavel",
		"responsavel",
		"prazo",
		"status",
		"progresso",
		"observacoes"
	];
	const rows = items.map((i) => [
		i.ordem,
		i.frente,
		i.etapa,
		i.entregavel,
		i.responsavel,
		i.prazo,
		i.status,
		i.progresso,
		i.observacoes
	].map(csvCell).join(","));
	return "﻿" + [head.join(","), ...rows].join("\n");
}
/** Progresso geral ponderado pelas etapas do P0. */
function overallProgress(items) {
	if (!items.length) return 0;
	return Math.round(items.reduce((acc, i) => acc + i.progresso, 0) / items.length);
}
var MatrizP0Panel = () => {
	const [items, setItems] = (0, import_react.useState)(() => withIds(P0_SEED));
	const [filtroStatus, setFiltroStatus] = (0, import_react.useState)("todos");
	const [filtroResp, setFiltroResp] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) setItems(JSON.parse(raw));
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
		} catch {}
	}, [items]);
	const update = (id, patch) => setItems((prev) => prev.map((i) => i.id === id ? {
		...i,
		...patch
	} : i));
	const visiveis = (0, import_react.useMemo)(() => items.filter((i) => filtroStatus === "todos" || i.status === filtroStatus).filter((i) => !filtroResp.trim() || i.responsavel.toLowerCase().includes(filtroResp.trim().toLowerCase())).sort((a, b) => a.ordem - b.ordem), [
		items,
		filtroStatus,
		filtroResp
	]);
	const geral = overallProgress(items);
	const concluidas = items.filter((i) => i.status === "Concluído").length;
	const bloqueadas = items.filter((i) => i.status === "Bloqueado").length;
	const exportCsv = () => {
		const blob = new Blob([buildP0Csv(items)], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `matriz-p0-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("CSV do P0 exportado.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Matriz Mestre — progresso do P0 | Painel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex, nofollow"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto max-w-6xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
					to: "/admin",
					className: "mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar ao painel"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Matriz Mestre — P0"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Acompanhe cada etapa do P0 por status, responsável e progresso. As alterações ficam salvas neste navegador e podem ser exportadas em CSV."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							className: "pb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm text-muted-foreground",
								children: "Progresso geral"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-3xl font-bold",
							"data-testid": "p0-progresso",
							children: [geral, "%"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
							value: geral,
							className: "mt-3"
						})] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							className: "pb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm text-muted-foreground",
								children: "Etapas concluídas"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-3xl font-bold",
							children: [
								concluidas,
								"/",
								items.length
							]
						}) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							className: "pb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm text-muted-foreground",
								children: "Bloqueadas"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-3xl font-bold",
							children: bloqueadas
						}) })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap items-end gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "f-status",
							children: "Status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "f-status",
							className: "mt-1 h-10 rounded-md border border-input bg-background px-3 text-sm",
							value: filtroStatus,
							onChange: (e) => setFiltroStatus(e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "todos",
								children: "Todos"
							}), P0_STATUS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s,
								children: s
							}, s))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "f-resp",
							children: "Responsável"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "f-resp",
							className: "mt-1",
							value: filtroResp,
							onChange: (e) => setFiltroResp(e.target.value),
							placeholder: "Filtrar por nome"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: exportCsv,
							className: "gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Exportar CSV"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "gap-2",
							onClick: () => {
								setItems(withIds(P0_SEED));
								toast.success("Backlog do P0 restaurado.");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), " Restaurar backlog"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "overflow-x-auto p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "w-10",
								children: "#"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Etapa" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Responsável" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Prazo" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "w-40",
								children: "Progresso"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: visiveis.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top text-muted-foreground",
								children: i.ordem
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium text-foreground",
										children: i.etapa
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											i.frente,
											" · ",
											i.entregavel
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										"aria-label": `Observações da etapa ${i.ordem}`,
										rows: 2,
										className: "mt-2 text-xs",
										value: i.observacoes,
										onChange: (e) => update(i.id, { observacoes: e.target.value })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"aria-label": `Responsável da etapa ${i.ordem}`,
									value: i.responsavel,
									onChange: (e) => update(i.id, { responsavel: e.target.value }),
									placeholder: "Nome"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "date",
									"aria-label": `Prazo da etapa ${i.ordem}`,
									value: i.prazo,
									onChange: (e) => update(i.id, { prazo: e.target.value })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "align-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": `Status da etapa ${i.ordem}`,
									className: "h-10 w-full rounded-md border border-input bg-background px-2 text-sm",
									value: i.status,
									onChange: (e) => update(i.id, { status: e.target.value }),
									children: P0_STATUS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s,
										children: s
									}, s))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] ${STATUS_CLASS[i.status]}`,
									children: i.status
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "align-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: 100,
									step: 5,
									"aria-label": `Progresso da etapa ${i.ordem}`,
									value: i.progresso,
									onChange: (e) => update(i.id, { progresso: Number(e.target.value) }),
									className: "w-full"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted-foreground",
									children: [i.progresso, "%"]
								})]
							})
						] }, i.id)) })] })
					})
				})
			]
		})]
	});
};
var SplitComponent = MatrizP0Panel;
//#endregion
export { SplitComponent as component };
