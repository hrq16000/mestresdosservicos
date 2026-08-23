import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { $t as HardDrive, Ct as MessageCircle, Mn as Cpu, P as ShieldCheck, U as Scale, u as Volume2, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/termos-eletronicos-e-informatica-BMRzLzfQ.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/termos-eletronicos-e-informatica";
var WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Li os termos específicos para eletrônicos e informática e quero um orçamento.");
var clausulas = [
	{
		icon: Cpu,
		t: "1. Escopo — informática e componentes",
		d: "Aplicável a desktops, notebooks, PC Gamer, workstations, placas-mãe, placas de vídeo, fontes, memórias, armazenamento e periféricos. Reparo em nível de componente (BGA, trilhas, VRM) só é executado quando expressamente aceito no orçamento e sempre com risco técnico declarado ao cliente."
	},
	{
		icon: Volume2,
		t: "2. Escopo — som e eletrônicos",
		d: "Aplicável a amplificadores, mesas, caixas ativas, receivers, TVs e eletrônicos em geral. Equipamentos com histórico de reparo anterior, umidade, oxidação, surto elétrico ou peças descontinuadas podem ter reparo inviabilizado após a abertura — nesse caso é devido apenas o diagnóstico."
	},
	{
		icon: TriangleAlert,
		t: "3. Risco inerente à abertura",
		d: "Equipamentos eletrônicos com falha prévia podem apresentar agravamento durante o diagnóstico (clipes, flats, parafusos oxidados, colas, componentes já fragilizados). Fotografamos o estado no recebimento; danos preexistentes registrados não geram responsabilidade da prestadora."
	},
	{
		icon: HardDrive,
		t: "4. Dados e backup",
		d: "Backup é responsabilidade do cliente antes da entrega do equipamento. Podemos executar backup como serviço adicional orçado à parte. Não há garantia de recuperação de dados em mídias com falha física, e não nos responsabilizamos por perda de dados em formatação, troca de armazenamento ou reparo de placa."
	},
	{
		icon: ShieldCheck,
		t: "5. Garantia delimitada",
		d: "A garantia cobre exclusivamente o serviço executado e a peça descrita na Ordem de Serviço. Não cobre outros defeitos do mesmo aparelho, desgaste natural, rede elétrica, líquidos, quedas, violação de lacre ou intervenção de terceiros. Peça fornecida pelo cliente: garantia do fornecedor."
	},
	{
		icon: Scale,
		t: "6. Valor declarado, seguro e sinistro",
		d: "O valor declarado pelo cliente é referência de mensuração, não valor de indenização. Em sinistro, seguro ou venda no estado, a apuração é feita por avaliação técnica de mercado do bem usado (idade, desgaste, disponibilidade de peças) e o valor pode ser inferior a 1/3 do valor declarado."
	}
];
var faqs = [
	{
		q: "Se o equipamento não tiver conserto, eu pago alguma coisa?",
		a: "É devido apenas o diagnóstico de R$ 99,99 (até 30 minutos). Se optar por não seguir com o reparo, o equipamento é remontado e devolvido no estado em que chegou, com laudo do que foi encontrado."
	},
	{
		q: "Como funciona a valoração do meu equipamento em caso de sinistro?",
		a: "O valor que você declara serve de referência. Em caso de sinistro, seguro ou venda no estado, a indenização é apurada por avaliação técnica de mercado do bem usado e pode ser inferior a 1/3 do valor declarado, considerando idade, desgaste e disponibilidade de peças."
	},
	{
		q: "Vocês garantem a recuperação dos meus dados?",
		a: "Não. Recuperação de dados é serviço de melhor esforço, sem garantia de resultado, especialmente em mídias com falha física. O backup prévio é responsabilidade do cliente e pode ser contratado à parte."
	},
	{
		q: "A garantia do reparo cobre outro defeito que aparecer depois?",
		a: "Não. A garantia cobre o serviço e a peça descritos na Ordem de Serviço. Defeito diferente em outro bloco do mesmo aparelho é novo atendimento, com novo diagnóstico."
	},
	{
		q: "Preciso enviar fotos e vídeos antes do atendimento?",
		a: "Sim. O envio de fotos e vídeos do equipamento e do defeito é obrigatório e universal para iniciar qualquer atendimento, orçamento ou agendamento."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br/"
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Termos e Condições",
				item: "https://www.mestredosservicos.com.br/termos-orcamento-pre-aprovado"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Termos para eletrônicos e informática",
				item: CANONICAL
			}
		]
	}, {
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	}]
};
var TermosEletronicos = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Termos para eletrônicos e informática | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Cláusulas específicas para eletrônicos, informática, som, placas e componentes: escopo, risco de abertura, dados, garantia e valoração em caso de seguro ou sinistro."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Termos para eletrônicos e informática | Mestre dos Serviços"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:url",
		content: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:type",
		content: "article"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(schema)
	})
] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "min-h-screen flex flex-col",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-hero py-14",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
							children: "Termos e cláusulas para eletrônicos, informática, som e componentes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Regras específicas de escopo, risco técnico, dados, garantia e valoração do equipamento em caso de seguro ou sinistro. Complementam os Termos, Condições, Valores e Prazos gerais."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl grid md:grid-cols-2 gap-4",
						children: clausulas.map(({ icon: Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-semibold text-base",
									children: t
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: d
							})]
						}, t))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold",
								children: "Seguro e sinistro — regra de valoração"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-900 dark:text-amber-100 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Ao declarar o valor do equipamento (ex.: “meu equipamento vale R$ X”), o cliente reconhece que se trata de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "referência de mensuração" }),
									", e não de valor de indenização garantido."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Em eventual sinistro, acionamento de seguro ou venda no estado, o valor apurado por avaliação técnica",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "poderá ser inferior a 1/3 do valor declarado" }),
									", considerando idade do bem, desgaste, disponibilidade de peças e cotação de mercado de usados."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O aceite dessa cláusula é exigido no quiz de orçamento, no mini-wizard de montagem de PC e no formulário de Ordem de Serviço, com registro de data e hora." })
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
								children: "Perguntas frequentes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: f.a
									})]
								}, f.q))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mt-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "whatsapp",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: WA,
										target: "_blank",
										rel: "noopener",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar no WhatsApp"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-3",
									children: [
										"Veja também:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-orcamento-pre-aprovado",
											className: "underline",
											children: "Termos, Condições, Valores e Prazos"
										}),
										" ",
										"•",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/politica-pecas-do-cliente",
											className: "underline",
											children: "política de peças do cliente"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/tabela-de-precos",
											className: "underline",
											children: "tabela de preços"
										})
									]
								})]
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
var SplitComponent = TermosEletronicos;
//#endregion
export { SplitComponent as component };
