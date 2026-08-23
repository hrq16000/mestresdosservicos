import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { Nn as Copy, On as Download, S as Trash2, rt as Plus, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/manifesto-provas-CzWOmZf4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "mds:manifesto-provas:v1";
var ETAPAS = [
	"Coleta / recebimento",
	"Inspeção visual",
	"Diagnóstico em bancada",
	"Execução do reparo",
	"Teste final",
	"Entrega / devolução"
];
var EMPTY = {
	arquivo: "",
	tipo: "foto",
	data: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
	etapa: ETAPAS[2],
	equipamento: "",
	legenda: "",
	local: "Bancada — Curitiba/PR",
	semDadosPessoais: false,
	autorizacaoCliente: false
};
var csvCell = (v) => `"${String(v).replace(/"/g, "\"\"")}"`;
function buildManifestoCsv(items) {
	const head = [
		"arquivo",
		"tipo",
		"data",
		"etapa",
		"equipamento",
		"legenda_factual",
		"local",
		"sem_dados_pessoais",
		"autorizacao_cliente"
	];
	const rows = items.map((i) => [
		i.arquivo,
		i.tipo,
		i.data,
		i.etapa,
		i.equipamento,
		i.legenda,
		i.local,
		i.semDadosPessoais,
		i.autorizacaoCliente
	].map(csvCell).join(","));
	return [head.join(","), ...rows].join("\n");
}
function download(name, content, mime) {
	const blob = new Blob([content], { type: mime });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	a.click();
	URL.revokeObjectURL(url);
}
var ManifestoProvasPanel = () => {
	const [items, setItems] = (0, import_react.useState)([]);
	const [form, setForm] = (0, import_react.useState)({ ...EMPTY });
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
	const pendentes = (0, import_react.useMemo)(() => items.filter((i) => !i.semDadosPessoais || !i.autorizacaoCliente).length, [items]);
	const add = () => {
		if (!form.arquivo.trim() || !form.equipamento.trim() || !form.legenda.trim()) {
			toast.error("Preencha arquivo, equipamento e legenda factual.");
			return;
		}
		setItems((prev) => [{
			id: crypto.randomUUID(),
			...form
		}, ...prev]);
		setForm({ ...EMPTY });
		toast.success("Prova adicionada ao manifesto.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Manifesto de provas (fotos e vídeos) | Painel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex, nofollow"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto max-w-5xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
					to: "/admin",
					className: "mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar ao painel"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Manifesto de provas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Registre cada foto/vídeo com etapa, data, equipamento e legenda factual antes de publicar. Exporte o manifesto para arquivo e revisão."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Nova prova"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "arquivo",
								children: "Arquivo (nome ou link)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "arquivo",
								value: form.arquivo,
								onChange: (e) => setForm({
									...form,
									arquivo: e.target.value
								}),
								placeholder: "IMG_0421.jpg"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tipo",
								children: "Tipo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "tipo",
								className: "mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
								value: form.tipo,
								onChange: (e) => setForm({
									...form,
									tipo: e.target.value
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "foto",
									children: "Foto"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "video",
									children: "Vídeo"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "data",
								children: "Data"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "data",
								type: "date",
								value: form.data,
								onChange: (e) => setForm({
									...form,
									data: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "etapa",
								children: "Etapa"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "etapa",
								className: "mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
								value: form.etapa,
								onChange: (e) => setForm({
									...form,
									etapa: e.target.value
								}),
								children: ETAPAS.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: e,
									children: e
								}, e))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "equip",
								children: "Equipamento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "equip",
								value: form.equipamento,
								onChange: (e) => setForm({
									...form,
									equipamento: e.target.value
								}),
								placeholder: "Notebook Dell Inspiron 15"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "local",
								children: "Local"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "local",
								value: form.local,
								onChange: (e) => setForm({
									...form,
									local: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "legenda",
									children: "Legenda factual (sem promessas)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "legenda",
									rows: 3,
									value: form.legenda,
									onChange: (e) => setForm({
										...form,
										legenda: e.target.value
									}),
									placeholder: "Inspeção da placa-mãe em bancada com registro do ponto avaliado antes do teste final."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: form.semDadosPessoais,
									onCheckedChange: (v) => setForm({
										...form,
										semDadosPessoais: Boolean(v)
									})
								}), "Revisado: sem dados pessoais visíveis (etiquetas, telas, documentos)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: form.autorizacaoCliente,
									onCheckedChange: (v) => setForm({
										...form,
										autorizacaoCliente: Boolean(v)
									})
								}), "Autorização do cliente registrada"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "md:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: add,
									className: "gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Adicionar ao manifesto"]
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-lg font-semibold",
							children: [
								"Manifesto (",
								items.length,
								")"
							]
						}),
						pendentes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-destructive/10 px-3 py-1 text-xs text-destructive",
							children: [pendentes, " sem revisão de privacidade completa"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									className: "gap-2",
									onClick: () => download(`manifesto-provas-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`, buildManifestoCsv(items), "text/csv;charset=utf-8"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									className: "gap-2",
									onClick: () => download(`manifesto-provas-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, JSON.stringify(items, null, 2), "application/json"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " JSON"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									className: "gap-2",
									onClick: () => {
										navigator.clipboard.writeText(buildManifestoCsv(items));
										toast.success("Manifesto copiado.");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), " Copiar"]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 overflow-x-auto rounded-lg border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Arquivo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Data" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Etapa" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Equipamento" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Legenda" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Privacidade" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 7,
						className: "text-center text-sm text-muted-foreground",
						children: "Nenhuma prova registrada ainda."
					}) }), items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "font-medium",
							children: [i.arquivo, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-xs text-muted-foreground",
								children: i.tipo
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: i.data }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: i.etapa }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: i.equipamento }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "max-w-[22rem] text-sm",
							children: i.legenda
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: i.semDadosPessoais && i.autorizacaoCliente ? "OK" : "Pendente"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": `Remover ${i.arquivo}`,
							onClick: () => setItems((prev) => prev.filter((p) => p.id !== i.id)),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						}) })
					] }, i.id))] })] })
				})
			]
		})]
	});
};
var SplitComponent = ManifestoProvasPanel;
//#endregion
export { SplitComponent as component };
