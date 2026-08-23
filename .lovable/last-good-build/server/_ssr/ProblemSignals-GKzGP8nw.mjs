import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { _ as trackPdfDownload } from "./track-BM69EJCD.mjs";
import { Ft as LoaderCircle, On as Download, Wn as CircleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ProblemSignals-GKzGP8nw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Checklists rápidos de verificação por sintoma (antes de acionar o técnico).
* O jsPDF (~415 KB) é carregado sob demanda, apenas no clique de download.
*/
var AZUL = [
	15,
	52,
	96
];
var CINZA = [
	90,
	96,
	110
];
var QUICK_CHECKLISTS = {
	"notebook-nao-liga": {
		slug: "notebook-nao-liga",
		titulo: "Notebook nao liga",
		resumo: "Verificacoes seguras que o usuario pode fazer em ate 10 minutos antes de acionar a assistencia tecnica.",
		itens: [
			{
				t: "Fonte e tomada",
				d: "Teste outra tomada e confirme se o LED da fonte acende com o cabo firme nos dois lados."
			},
			{
				t: "Carga minima",
				d: "Deixe carregando 30 minutos desligado antes de tentar ligar novamente."
			},
			{
				t: "Descarga residual",
				d: "Desconecte a fonte, segure o botao liga por 20 segundos e reconecte apenas a fonte."
			},
			{
				t: "Sinal de video",
				d: "Observe se ha luz de teclado, som de ventoinha ou imagem fraca contra a luz."
			},
			{
				t: "Monitor externo",
				d: "Conecte um monitor por HDMI para separar falha de tela de falha de placa."
			},
			{
				t: "Perifericos",
				d: "Remova pendrives, HD externo, dock e cartao de memoria e tente ligar limpo."
			},
			{
				t: "Historico",
				d: "Anote se houve queda, liquido, cheiro de queimado, oscilacao de energia ou atualizacao recente."
			}
		],
		quandoParar: [
			"Cheiro de queimado, fumaca ou aquecimento anormal.",
			"Contato com liquido: nao tente ligar novamente.",
			"Bateria estufada ou carcaca deformada."
		]
	},
	"computador-lento": {
		slug: "computador-lento",
		titulo: "Computador lento",
		resumo: "Roteiro de triagem para separar lentidao por software de lentidao por hardware ou temperatura.",
		itens: [
			{
				t: "Espaco livre em disco",
				d: "Confirme pelo menos 15% do disco livre no volume do sistema."
			},
			{
				t: "Programas na inicializacao",
				d: "Liste o que abre junto com o sistema e desative o que nao usa."
			},
			{
				t: "Uso de CPU, memoria e disco",
				d: "Abra o gerenciador de tarefas em repouso e anote o processo com maior consumo."
			},
			{
				t: "Temperatura",
				d: "Observe ventoinha barulhenta, base quente e travamentos apos alguns minutos de uso."
			},
			{
				t: "Tipo de disco",
				d: "Verifique se o sistema roda em HD mecanico. A troca por SSD costuma ser o maior ganho."
			},
			{
				t: "Atualizacoes",
				d: "Confirme se ha atualizacao de sistema pendente ou reiniciando em loop."
			},
			{
				t: "Seguranca",
				d: "Anote pop-ups, extensoes desconhecidas no navegador e paginas de busca alteradas."
			}
		],
		quandoParar: [
			"Ruido de clique no disco ou desligamento espontaneo.",
			"Tela azul recorrente ou arquivos desaparecendo.",
			"Suspeita de sequestro de dados: nao reinicie e nao formate."
		]
	}
};
var generateQuickChecklistPdf = async (slug) => {
	const data = QUICK_CHECKLISTS[slug];
	if (!data) throw new Error(`Checklist desconhecido: ${slug}`);
	const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => n.t);
	const doc = new jsPDF({
		unit: "mm",
		format: "a4"
	});
	const W = doc.internal.pageSize.getWidth();
	const H = doc.internal.pageSize.getHeight();
	doc.setFillColor(...AZUL);
	doc.rect(0, 0, W, 26, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(15);
	doc.text(`Checklist rapido - ${data.titulo}`, 14, 12);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text("Mestre dos Servicos - Curitiba e Regiao - WhatsApp", 14, 19);
	let y = 36;
	doc.setTextColor(...CINZA);
	doc.setFontSize(10);
	for (const line of doc.splitTextToSize(data.resumo, W - 28)) {
		doc.text(line, 14, y);
		y += 5;
	}
	y += 4;
	doc.setTextColor(0, 0, 0);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text("Verificacoes", 14, y);
	y += 7;
	data.itens.forEach((item, i) => {
		if (y > H - 40) {
			doc.addPage();
			y = 20;
		}
		doc.setDrawColor(...AZUL);
		doc.rect(14, y - 4, 4.5, 4.5);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(10.5);
		doc.setTextColor(0, 0, 0);
		doc.text(`${i + 1}. ${item.t}`, 22, y);
		y += 5;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(9.5);
		doc.setTextColor(...CINZA);
		for (const line of doc.splitTextToSize(item.d, W - 40)) {
			doc.text(line, 22, y);
			y += 4.6;
		}
		y += 3;
	});
	if (y > H - 45) {
		doc.addPage();
		y = 20;
	}
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.setTextColor(0, 0, 0);
	doc.text("Pare e chame um tecnico se", 14, y);
	y += 6;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	doc.setTextColor(...CINZA);
	for (const alerta of data.quandoParar) for (const line of doc.splitTextToSize(`- ${alerta}`, W - 28)) {
		doc.text(line, 14, y);
		y += 4.6;
	}
	y += 6;
	doc.setFontSize(9);
	doc.text("Este checklist e informativo. Diagnostico definitivo depende de avaliacao tecnica presencial ou por triagem com fotos e videos.", 14, y, { maxWidth: W - 28 });
	doc.save(`checklist-${data.slug}.pdf`);
};
/**
* Bloco com o resumo do checklist rápido do sintoma + download em PDF
* (jsPDF carregado sob demanda). Rastreia o download no GA4.
*/
var QuickChecklistDownload = ({ slug, surface, className }) => {
	const data = QUICK_CHECKLISTS[slug];
	const [loading, setLoading] = (0, import_react.useState)(false);
	if (!data) return null;
	const handle = async () => {
		trackPdfDownload({
			surface,
			label: `checklist_${data.slug}`,
			category: "informatica"
		});
		setLoading(true);
		try {
			await generateQuickChecklistPdf(data.slug);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-2xl border border-border bg-card p-5 md:p-6", className),
		"aria-labelledby": `checklist-${data.slug}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				id: `checklist-${data.slug}`,
				className: "font-display text-xl md:text-2xl font-bold mb-2",
				children: ["Checklist rápido — ", data.titulo]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-foreground/80 max-w-[68ch] mb-4",
				children: data.resumo
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-2 sm:grid-cols-2 mb-5",
				children: data.itens.slice(0, 6).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-sm text-foreground/85 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-secondary",
						children: "✓"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "font-semibold text-foreground",
							children: [i.t, ":"]
						}),
						" ",
						i.d
					] })]
				}, i.t))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: handle,
				disabled: loading,
				variant: "secondary",
				className: "gap-2",
				children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "h-4 w-4 animate-spin",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), loading ? "Gerando PDF…" : "Baixar checklist em PDF"]
			})
		]
	});
};
/**
* Bloco compacto de sinais de um sintoma. Apresenta indícios,
* nunca diagnóstico confirmado.
*/
var ProblemSignals = ({ signals, title = "Sinais principais", className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
	className: cn("rounded-xl border border-border bg-card p-4 md:p-5", className),
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-base font-semibold text-foreground mb-3",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid gap-2 sm:grid-cols-2",
			children: signals.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start gap-2 text-sm text-foreground/85",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					className: "h-4 w-4 mt-0.5 shrink-0 text-secondary",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })]
			}, s))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-xs text-muted-foreground",
			children: "Sinais são indícios: a causa só é confirmada após diagnóstico técnico."
		})
	]
});
//#endregion
export { QuickChecklistDownload as n, ProblemSignals as t };
