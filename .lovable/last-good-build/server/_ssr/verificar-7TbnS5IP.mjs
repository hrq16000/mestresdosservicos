import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, F as ShieldAlert, Ft as LoaderCircle, Hn as CircleCheck, On as Download } from "../_libs/lucide-react.mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DhM-3Urk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verificar-7TbnS5IP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var _JsPDFCtor = null;
var loadJsPDF = async () => {
	if (!_JsPDFCtor) _JsPDFCtor = (await import("../_libs/jspdf.mjs").then((n) => n.t)).jsPDF;
	return _JsPDFCtor;
};
var COR_PRIMARIA = [
	15,
	52,
	96
];
var COR_SECUNDARIA = [
	233,
	69,
	96
];
var COR_TEXTO = [
	40,
	40,
	40
];
var SECOES = [
	{
		titulo: "1. Cadastro técnico dos equipamentos",
		itens: [
			{
				n: "1.1",
				t: "Inventário",
				d: "Marca, modelo, capacidade (BTU/h), ano de fabricação, número de série e localização exata de cada split, central e fancoil."
			},
			{
				n: "1.2",
				t: "Identificação visual",
				d: "Etiqueta em cada equipamento com código interno usado no PMOC."
			},
			{
				n: "1.3",
				t: "Documentação",
				d: "Manuais, NF de aquisição e ART de instalação arquivados em pasta digital do condomínio."
			}
		]
	},
	{
		titulo: "2. Cronograma de manutenção (Lei 13.589/2018)",
		itens: [
			{
				n: "2.1",
				t: "Mensal",
				d: "Inspeção visual, limpeza de filtros, verificação de ruídos anormais e drenagem."
			},
			{
				n: "2.2",
				t: "Trimestral",
				d: "Higienização interna, inspeção elétrica, medição de temperatura insuflada/retorno."
			},
			{
				n: "2.3",
				t: "Semestral",
				d: "Limpeza da serpentina, verificação de pressão de gás e teste de vazamentos."
			},
			{
				n: "2.4",
				t: "Anual",
				d: "Higienização técnica com produto Anvisa, IAQ (qualidade do ar) e auditoria do plano."
			}
		]
	},
	{
		titulo: "3. Inspeção elétrica (NBR 5410)",
		itens: [
			{
				n: "3.1",
				t: "Quadro dedicado",
				d: "Disjuntor exclusivo por equipamento, com identificação e capacidade correta."
			},
			{
				n: "3.2",
				t: "DR e DPS",
				d: "Proteção diferencial residual e contra surto dimensionados; teste anual de atuação."
			},
			{
				n: "3.3",
				t: "Termografia",
				d: "Medição infravermelha do quadro durante operação plena; tolerância < 10 °C entre fases."
			},
			{
				n: "3.4",
				t: "Aterramento",
				d: "Verificação de continuidade e resistência conforme NBR 5419."
			}
		]
	},
	{
		titulo: "4. Higienização e qualidade do ar (IAQ)",
		itens: [
			{
				n: "4.1",
				t: "Produtos",
				d: "Apenas produtos registrados na Anvisa, com FISPQ arquivado."
			},
			{
				n: "4.2",
				t: "Ambientes coletivos",
				d: "Salões de festa, auditórios e portarias: análise de IAQ anual com laudo técnico."
			},
			{
				n: "4.3",
				t: "Registro fotográfico",
				d: "Antes/depois de cada higienização, anexado ao relatório mensal."
			}
		]
	},
	{
		titulo: "5. Gás refrigerante",
		itens: [
			{
				n: "5.1",
				t: "Pressão",
				d: "Medição anual; recarga somente por técnico habilitado MOPP/CFC."
			},
			{
				n: "5.2",
				t: "Vazamentos",
				d: "Teste com detector eletrônico ou espuma; correção imediata e nova carga."
			},
			{
				n: "5.3",
				t: "Descarte",
				d: "Gás retirado coletado em cilindro de recolhimento (Resolução Conama 340)."
			}
		]
	},
	{
		titulo: "6. Responsável técnico (RT) e documentação",
		itens: [
			{
				n: "6.1",
				t: "ART/TRT",
				d: "Plano assinado por engenheiro mecânico ou técnico habilitado, com ART/TRT registrada no conselho."
			},
			{
				n: "6.2",
				t: "Relatório mensal",
				d: "Entregue ao síndico com fotos, ocorrências, pendências e plano de ação."
			},
			{
				n: "6.3",
				t: "Relatório anual",
				d: "Auditoria do PMOC, atualização do inventário e renovação dos termos."
			}
		]
	},
	{
		titulo: "7. Garantia estendida e cláusula de manutenção preventiva",
		itens: [
			{
				n: "7.1",
				t: "Vínculo obrigatório",
				d: "Garantias estendidas (5, 15 e 30 anos) só permanecem válidas com contrato de manutenção preventiva ativo no escopo correspondente."
			},
			{
				n: "7.2",
				t: "Perda de garantia",
				d: "Interrupção do contrato preventivo, intervenção de terceiros ou mau uso anulam a garantia estendida — garantia legal (CDC 90 dias) permanece."
			},
			{
				n: "7.3",
				t: "Acionamento",
				d: "Abertura via WhatsApp B2B ou /facilities/abrir-chamado com número de protocolo."
			}
		]
	}
];
var ATA_MODELO = [
	"Aos ___ dias do mês de _______ de 20___, o condomínio _______________________________________",
	"reunido em Assembleia Geral, aprova a contratação do Plano de Manutenção, Operação e Controle",
	"(PMOC) dos sistemas de climatização, conforme Lei 13.589/2018, sendo o(a) profissional",
	"_______________________________________ (registro nº _______________) designado(a) como",
	"responsável técnico(a). O plano será revisado anualmente e o relatório mensal entregue ao(à)",
	"síndico(a) por meio digital. Encerrada a discussão, lavrou-se a presente ata."
];
var FOOTER_TEXT = "Mestre dos Serviços • www.mestredosservicos.com.br • WhatsApp B2B";
var renderHeader = (doc, titulo) => {
	const pageW = doc.internal.pageSize.getWidth();
	doc.setFillColor(...COR_PRIMARIA);
	doc.rect(0, 0, pageW, 22, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text("Checklist PMOC para Condomínios", 14, 10);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text(titulo, 14, 17);
};
var renderFooter = (doc, page, total) => {
	const pageW = doc.internal.pageSize.getWidth();
	const pageH = doc.internal.pageSize.getHeight();
	doc.setFillColor(...COR_PRIMARIA);
	doc.rect(0, pageH - 12, pageW, 12, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFontSize(8);
	doc.text(FOOTER_TEXT, pageW / 2, pageH - 5, { align: "center" });
	doc.text(`Página ${page} / ${total}`, pageW - 14, pageH - 5, { align: "right" });
};
var generatePmocFullPdf = async (input) => {
	const doc = new (await (loadJsPDF()))({
		unit: "mm",
		format: "a4"
	});
	const pageW = doc.internal.pageSize.getWidth();
	const margin = 14;
	const usable = pageW - 28;
	renderHeader(doc, "Versão completa (Lei 13.589/2018 + NBR 16401)");
	doc.setTextColor(...COR_TEXTO);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(20);
	doc.text("PMOC — Plano de Manutenção,", margin, 50);
	doc.text("Operação e Controle", margin, 60);
	doc.setFontSize(11);
	doc.setFont("helvetica", "normal");
	doc.text("Documento personalizado e validado por double opt-in (LGPD).", margin, 72);
	doc.setDrawColor(...COR_SECUNDARIA);
	doc.setLineWidth(.6);
	doc.line(margin, 78, pageW - margin, 78);
	const ident = [
		`Responsável: ${input.nome || "—"}`,
		`Organização: ${input.organizacao || "—"}`,
		`E-mail confirmado: ${input.email || "—"}`,
		`Cidade / bairro: ${input.cidade || "Curitiba / RMC"}`,
		`Unidades estimadas: ${input.unidades ?? "—"}`,
		`Confirmação LGPD em: ${new Date(input.confirmedAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`,
		`Versão da política: ${input.policyVersion}`
	];
	doc.setFontSize(10);
	ident.forEach((t, i) => doc.text(t, margin, 88 + i * 6));
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(...COR_PRIMARIA);
	doc.text("Como usar este documento", margin, 140);
	doc.setFont("helvetica", "normal");
	doc.setTextColor(...COR_TEXTO);
	doc.setFontSize(10);
	const intro = doc.splitTextToSize("Imprima as seções 1 a 6 e use-as como roteiro de auditoria com o responsável técnico. A seção 7 explica como manter as garantias estendidas (1, 3, 5, 10, 15 e 30 anos) atreladas à manutenção preventiva. A seção 8 traz um modelo de ata para aprovação em assembleia.", usable);
	doc.text(intro, margin, 148);
	SECOES.forEach((sec) => {
		doc.addPage();
		renderHeader(doc, sec.titulo);
		doc.setTextColor(...COR_TEXTO);
		let y = 32;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(13);
		doc.text(sec.titulo, margin, y);
		y += 8;
		doc.setFontSize(10);
		sec.itens.forEach((it) => {
			if (y > 250) {
				doc.addPage();
				renderHeader(doc, sec.titulo);
				y = 32;
			}
			doc.setFont("helvetica", "bold");
			doc.text(`${it.n} ${it.t}`, margin, y);
			doc.setFont("helvetica", "normal");
			const lines = doc.splitTextToSize(it.d, usable);
			doc.text(lines, margin, y + 5);
			y += 6 + lines.length * 4.6 + 3;
		});
	});
	doc.addPage();
	renderHeader(doc, "8. Modelo de ata para aprovação em assembleia");
	doc.setTextColor(...COR_TEXTO);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(13);
	doc.text("8. Modelo de ata (assembleia)", margin, 32);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(10);
	let y = 42;
	ATA_MODELO.forEach((ln) => {
		const wrapped = doc.splitTextToSize(ln, usable);
		doc.text(wrapped, margin, y);
		y += wrapped.length * 5 + 2;
	});
	doc.setFont("helvetica", "italic");
	doc.setFontSize(9);
	doc.setTextColor(120, 120, 120);
	doc.text("Documento informativo. A execução do PMOC deve ser conduzida por profissional habilitado.", margin, y + 10);
	const total = doc.getNumberOfPages();
	for (let i = 1; i <= total; i++) {
		doc.setPage(i);
		renderFooter(doc, i, total);
	}
	return doc;
};
var downloadPmocFullPdf = async (input) => {
	const doc = await generatePmocFullPdf(input);
	const safe = (input.organizacao || input.nome || "condominio").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();
	doc.save(`checklist-pmoc-completo-${safe}.pdf`);
};
var PATH = "/pmoc/verificar";
var PmocVerificar = () => {
	const [params] = useSearchParams();
	const token = params.get("token")?.trim() ?? "";
	const [state, setState] = (0, import_react.useState)(token ? "loading" : "missing");
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!token) return;
		let active = true;
		(async () => {
			const { data: rows, error } = await supabase.rpc("confirm_pmoc_optin", { _token: token });
			if (!active) return;
			if (error || !rows || rows.length === 0) {
				setState("invalid");
				return;
			}
			const r = rows[0];
			setData({
				id: r.id,
				nome: r.nome,
				organizacao: r.organizacao,
				cidade: r.cidade,
				unidades: r.unidades,
				email: r.email,
				policyVersion: r.lgpd_policy_version,
				confirmedAt: r.confirmed_at,
				alreadyConfirmed: r.already_confirmed
			});
			setState("ok");
			trackB2B({
				event: "pmoc_signup",
				segment: "condominio",
				metadata: {
					stage: "confirmed",
					already: r.already_confirmed
				}
			});
		})();
		return () => {
			active = false;
		};
	}, [token]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
		path: PATH,
		title: "Confirmação do checklist PMOC | Mestre dos Serviços",
		description: "Confirme seu cadastro e baixe o checklist PMOC completo (Lei 13.589/2018) para condomínios em Curitiba e RMC.",
		keywords: "PMOC condomínio, checklist PMOC, manutenção predial Curitiba",
		schemas: [],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-14 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-3xl text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl md:text-4xl font-bold text-primary-foreground mb-3",
					children: "Confirmação do checklist PMOC"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-primary-foreground/85",
					children: "Estamos validando seu cadastro (double opt-in LGPD) para liberar o checklist completo."
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-2xl",
				children: [
					state === "missing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-8 w-8 text-destructive mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold mb-1",
								children: "Link inválido"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/75 mb-4",
								children: "Faltou o token de confirmação. Verifique no e-mail que enviamos ou refaça o pré-cadastro."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "hero",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/checklist-pmoc",
									children: "Refazer cadastro"
								})
							})
						]
					}),
					state === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center py-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin mx-auto text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/65 mt-3",
							children: "Validando seu token…"
						})]
					}),
					state === "invalid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-8 w-8 text-destructive mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold mb-1",
								children: "Token não encontrado"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/75 mb-4",
								children: "Esse link pode ter expirado ou já ter sido usado em outro dispositivo. Refaça o pré-cadastro para receber um novo link de confirmação."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "hero",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/checklist-pmoc",
									children: "Refazer cadastro"
								})
							})
						]
					}),
					state === "ok" && data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-secondary/50 bg-secondary/10 p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-3 text-secondary font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6" }),
									" ",
									data.alreadyConfirmed ? "Cadastro já confirmado" : "Cadastro confirmado!"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-foreground/85 mb-4",
								children: [
									"Olá ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.nome.split(" ")[0] }),
									", seu opt-in foi registrado conforme LGPD. Agora você pode baixar o ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "checklist PMOC completo" }),
									" (multi-página, Lei 13.589/2018) personalizado com os dados do seu condomínio."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "hero",
									size: "lg",
									className: "gap-2",
									onClick: () => {
										downloadPmocFullPdf({
											nome: data.nome,
											organizacao: data.organizacao,
											cidade: data.cidade,
											unidades: data.unidades,
											email: data.email,
											policyVersion: data.policyVersion,
											confirmedAt: data.confirmedAt
										}).catch((err) => console.error("PMOC full PDF failed", err));
										trackB2B({
											event: "pmoc_pdf_download",
											segment: "condominio",
											metadata: { variant: "full" }
										});
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-5 w-5" }), " Baixar checklist completo (PDF)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "lg",
									className: "gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/facilities/abrir-chamado?segment=condominio&scroll=1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Quero um orçamento de PMOC"]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-foreground/60 mt-3",
								children: [
									"Confirmação registrada em",
									" ",
									new Date(data.confirmedAt).toLocaleString("pt-BR"),
									" · LGPD versão ",
									data.policyVersion,
									"."
								]
							})
						]
					})
				]
			})
		})]
	});
};
var SplitComponent = PmocVerificar;
//#endregion
export { SplitComponent as component };
