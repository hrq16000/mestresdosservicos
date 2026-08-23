import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, P as ShieldCheck, U as Scale, pt as PackageCheck, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/politica-pecas-do-cliente-BsOCG3VN.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/politica-pecas-do-cliente";
var WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Li a política de peças do cliente e quero um orçamento.");
var blocos = [
	{
		icon: PackageCheck,
		t: "Compatibilidade",
		d: "Conferimos a lista completa antes de montar: placa-mãe, processador, memória, armazenamento, placa de vídeo, dimensionamento da fonte e espaço do gabinete para a refrigeração. Se algo for incompatível, paramos a montagem e avisamos — nunca substituímos uma peça por conta própria."
	},
	{
		icon: Scale,
		t: "Procedência",
		d: "Aceitamos peças novas ou usadas, de qualquer loja ou marketplace. Não exigimos nota fiscal, mas registramos em foto o estado de cada item no recebimento. Peças com indício de violação, lacre rompido ou reparo anterior são anotadas na Ordem de Serviço antes da montagem."
	},
	{
		icon: TriangleAlert,
		t: "Integridade",
		d: "Componentes com dano visível (pinos tortos, trilhas queimadas, capacitores estufados, conectores quebrados) são fotografados e comunicados antes de qualquer instalação. Só prosseguimos com sua autorização expressa por escrito no WhatsApp."
	},
	{
		icon: Clock,
		t: "Prazos de troca",
		d: "O prazo de troca de peça fornecida por você é o do fornecedor onde comprou (CDC: 7 dias para arrependimento em compra online, 90 dias para vício em produto durável, salvo garantia contratual maior). Emitimos laudo técnico descrevendo o defeito para você acionar a loja."
	}
];
var faqs = [
	{
		q: "Qual a diferença entre garantia da peça e garantia da mão de obra?",
		a: "Peça fornecida por você: a garantia da peça é do fornecedor onde comprou. Nossa responsabilidade cobre exclusivamente a montagem e a configuração que executamos. Peça adquirida através da Mestre dos Serviços: garantia da peça e da mão de obra ficam conosco."
	},
	{
		q: "Vocês aceitam peças usadas ou compradas em marketplace?",
		a: "Sim. Aceitamos peças novas ou usadas de qualquer procedência. Registramos em foto o estado de cada item no recebimento e informamos qualquer dano visível antes de montar."
	},
	{
		q: "Se a peça que eu forneci queimar depois da montagem, quem responde?",
		a: "A garantia é do fornecedor da peça. Emitimos laudo técnico gratuito descrevendo o defeito para apoiar sua troca. Nossa garantia responde apenas se o defeito decorrer comprovadamente de erro de montagem ou de configuração feita por nós."
	},
	{
		q: "O que não está coberto pela garantia de montagem?",
		a: "Overclock de qualquer componente, uso inadequado, violação de lacre, abertura por terceiros, danos por rede elétrica, líquidos ou transporte feito pelo cliente, e desempenho em jogos ou benchmarks."
	},
	{
		q: "Como é calculado o valor do meu equipamento em caso de sinistro?",
		a: "O valor declarado por você serve de referência. Em caso de sinistro, seguro ou venda no estado, a indenização é apurada por avaliação técnica de mercado do bem usado, considerando idade, desgaste e estado — podendo ser inferior a 1/3 do valor declarado."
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
				name: "Montagem de PC",
				item: "https://www.mestredosservicos.com.br/servicos/montagem-de-pc"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Política de peças do cliente",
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
var PoliticaPecasCliente = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Política de peças do cliente | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Regras para peças fornecidas pelo cliente: compatibilidade, procedência, integridade, prazos de troca e diferença entre garantia da peça e da mão de obra."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Política de peças do cliente | Mestre dos Serviços"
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
							children: "Política de peças fornecidas pelo cliente"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Compatibilidade, procedência, integridade, prazos de troca e o que cobre cada garantia — regras válidas para montagem de desktops, PC Gamer e reparos de eletrônicos."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl grid md:grid-cols-2 gap-4",
						children: blocos.map(({ icon: Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-semibold",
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
							className: "flex items-center justify-center gap-2 mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center",
								children: "Peça x mão de obra"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: "Garantia de montagem"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Encaixe, fixação, cabeamento interno, pasta térmica e instalação da refrigeração executados por nós."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: "Garantia de configuração"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "BIOS/UEFI, sistema e drivers oficiais. Reconfiguramos sem custo se algo que ajustamos deixar de funcionar."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: "Garantia da peça"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Peça sua: garantia do fornecedor. Peça adquirida conosco: garantia de peça e de mão de obra nossa."
									})]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold",
								children: "Valor do equipamento e depreciação"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-900 dark:text-amber-100 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Para eletrônicos, informática, som, placas e componentes eletrônicos, o valor declarado pelo cliente é apenas uma ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "referência de mensuração" }),
									" — não é valor de indenização garantido."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Em caso de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "eventual sinistro, dano ou venda do equipamento no estado" }),
									", o valor pago pela seguradora ou apurado em avaliação técnica ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "poderá ser inferior a 1/3 do valor declarado" }),
									", considerando idade do bem, desgaste, disponibilidade de peças e cotação de mercado de usados."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Essa mesma declaração está disponível dentro do formulário de Ordem de Serviço e do quiz de orçamento, com aceite registrado junto aos",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-orcamento-pre-aprovado",
										className: "underline",
										children: "Termos, Condições, Valores e Prazos"
									}),
									"."
								] })
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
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
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Enviar lista de peças pelo WhatsApp"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-3",
									children: [
										"Veja também:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/servicos/montagem-de-pc",
											className: "underline",
											children: "montagem de PC e PC Gamer"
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
var SplitComponent = PoliticaPecasCliente;
//#endregion
export { SplitComponent as component };
