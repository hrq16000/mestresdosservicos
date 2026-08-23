import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { A as trackWhatsApp } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Jn as ChevronDown, Ln as ClipboardCheck, V as Search, Wn as CircleAlert, b as Truck, r as Wrench, v as Tv, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as NAP } from "./nap-CofUWAM9.mjs";
import { t as ContextualServiceLinks } from "./ContextualServiceLinks-Cdw2QzRY.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-tv-CWhX7kHN.js
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_DEFECTS = [
	{
		titulo: "TV não liga (sem nenhum sinal)",
		sintomas: [
			"LED frontal apagado",
			"Sem som, sem imagem",
			"Não responde ao controle nem aos botões"
		],
		causas: [
			"Fonte queimada",
			"Fusível interno rompido",
			"Cabo de força ou tomada com defeito",
			"Placa principal danificada"
		],
		avaliacao: "Testar tomada e cabo. Se LED ficar apagado, geralmente é fonte/placa principal — orçamento médio R$ 350–700."
	},
	{
		titulo: "Tela preta com som",
		sintomas: [
			"Áudio normal",
			"Tela completamente apagada",
			"LED de stand-by aceso"
		],
		causas: [
			"Backlight (LEDs internos) queimados",
			"Inversor/driver de tela com defeito",
			"T-CON com falha"
		],
		avaliacao: "Lanterna no painel revela imagem fraca = backlight. Reparo R$ 450–900 sem trocar o painel."
	},
	{
		titulo: "Linhas verticais ou horizontais",
		sintomas: [
			"Faixas coloridas fixas",
			"Listras que aumentam com o calor",
			"Imagem dividida ou duplicada"
		],
		causas: [
			"Flat cable do painel descontatado",
			"T-CON com solda fria",
			"Painel LCD com falha interna"
		],
		avaliacao: "Em alguns casos resolve recolocando o flat (R$ 300–500). Painel danificado raramente compensa em TVs ≤ 50\"."
	},
	{
		titulo: "Tela quebrada / trincada",
		sintomas: [
			"Trincos visíveis no vidro",
			"Manchas pretas se espalhando",
			"Áreas sem imagem após queda/impacto"
		],
		causas: ["Impacto, queda ou pressão pontual", "Transporte indevido"],
		avaliacao: "Painel não tem reparo localizado — só troca completa. Em geral só compensa em 55\"+, OLED ou modelos premium. Diagnóstico honesto antes."
	},
	{
		titulo: "Manchas escuras ou esverdeadas",
		sintomas: [
			"Mancha que não some",
			"Áreas escuras tipo 'borrão'",
			"Aparece após pancada interna"
		],
		causas: ["Pressão no painel LCD/LED", "Vazamento de cristal líquido"],
		avaliacao: "Sem reparo localizado — exige troca do painel. Avaliamos custo-benefício antes de qualquer despesa."
	},
	{
		titulo: "TV liga e desliga sozinha",
		sintomas: [
			"Reinicia em loop",
			"Desliga após alguns minutos",
			"LED pisca padrão de erro"
		],
		causas: [
			"Capacitores estufados na fonte",
			"Superaquecimento da placa principal",
			"Atualização de firmware corrompida"
		],
		avaliacao: "Troca de capacitores R$ 250–400. Se persistir, placa principal — orçamento conforme modelo."
	},
	{
		titulo: "Imagem com cores erradas / sem cor",
		sintomas: [
			"Tons rosa, verde ou azul dominantes",
			"Preto e branco apenas",
			"Cores invertidas"
		],
		causas: [
			"T-CON com defeito",
			"Conector do painel oxidado",
			"Configuração corrompida"
		],
		avaliacao: "Resetar TV primeiro. Se mantiver, é T-CON: R$ 350–650 dependendo do modelo."
	},
	{
		titulo: "Smart TV sem Wi-Fi / apps travando",
		sintomas: [
			"Não conecta na rede",
			"Apps fechando sozinho",
			"Sistema lento"
		],
		causas: [
			"Módulo Wi-Fi com defeito",
			"Memória interna corrompida",
			"Firmware desatualizado"
		],
		avaliacao: "Atualização e reset costumam resolver (mão de obra R$ 150–250). Módulo Wi-Fi: R$ 200–400."
	}
];
var TVDefectsDetail = ({ defects = DEFAULT_DEFECTS, title = "Defeitos comuns de TV e tela — sintomas, causas e como avaliar", description = "Identifique o problema antes do orçamento. Em todos os casos o diagnóstico é honesto e você só aprova o reparo se compensar.", className = "" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `py-12 md:py-16 bg-background ${className}`,
		"aria-labelledby": "tv-defects-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-8 md:mb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "tv-defects-title",
						className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-2",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm md:text-base max-w-2xl mx-auto",
						children: description
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: defects.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "bg-card border border-border/60 rounded-xl p-5 card-lift hover:border-secondary/50 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex items-start gap-2 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-base md:text-lg text-foreground",
								children: d.titulo
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold text-foreground/90 mb-1 text-xs uppercase tracking-wide flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3 w-3" }), " Sintomas"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "list-disc list-inside text-muted-foreground space-y-0.5 ml-1",
									children: d.sintomas.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s }, s))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground/90 mb-1 text-xs uppercase tracking-wide",
									children: "Causas prováveis"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "list-disc list-inside text-muted-foreground space-y-0.5 ml-1",
									children: d.causas.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: c }, c))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-secondary/10 border border-secondary/30 rounded-lg p-2.5 flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-foreground/85 text-xs md:text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-semibold",
											children: "Como avaliar: "
										}), d.avaliacao]
									})]
								})
							]
						})]
					}, d.titulo))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-xs text-muted-foreground",
					children: "Valores de referência. Orçamento final só após diagnóstico, sempre aprovado por você (CDC)."
				})
			]
		})
	});
};
var WHATSAPP = "https://wa.me/5541997452053";
var FAQ = [
	{
		q: "Minha TV está sem imagem mas tem som — o que pode ser?",
		a: "Quase sempre é backlight (LEDs internos) queimado, inversor com defeito ou T-CON com falha. Confira com uma lanterna apontada para o painel: se aparecer imagem fraca, é backlight. O reparo fica entre R$ 450 e R$ 900 conforme a polegada e não exige troca do painel.",
		msg: "Olá! Minha TV está com tela preta e som normal. Pode me orçar o conserto?"
	},
	{
		q: "Apareceram listras ou linhas verticais/horizontais. Tem conserto?",
		a: "Em muitos casos é o flat cable do painel descontatado ou o T-CON com solda fria — orçamento entre R$ 300 e R$ 500. Quando o defeito é no painel LCD/LED, raramente compensa em TVs até 50\". Diagnóstico R$ 90 sem compromisso e você decide.",
		msg: "Olá! Minha TV apareceu listras na tela. Quero um diagnóstico."
	},
	{
		q: "Tela quebrada ou trincada — vale a pena trocar?",
		a: "Painel não tem reparo localizado, só troca completa. Em TVs LED/LCD de até 50\" o painel custa próximo a uma TV nova; em modelos 55\"+ ou OLED, costuma compensar. Trazemos o orçamento real da peça antes para você decidir com transparência.",
		msg: "Olá! Minha TV está com a tela trincada. Pode me orçar a troca?"
	},
	{
		q: "Backlight queimado — quanto custa e tem garantia?",
		a: "A troca de backlight (kit de LEDs) varia de R$ 450 a R$ 900 conforme polegada (32\" a 75\") e marca. Damos 90 dias de garantia em mão de obra e a garantia da peça do fornecedor. Prazo padrão 15–60 dias úteis dependendo da disponibilidade.",
		msg: "Olá! Quero orçamento para trocar o backlight da minha TV."
	},
	{
		q: "Manchas escuras ou esverdeadas — tem reparo?",
		a: "Não. Manchas indicam pressão interna no painel ou vazamento de cristal líquido — só troca de painel resolve. Avaliamos o custo-benefício honestamente: se não compensa, te dizemos antes de qualquer despesa além dos R$ 90 da coleta.",
		msg: "Olá! Minha TV está com mancha escura. Quero entender se compensa o conserto."
	},
	{
		q: "TV liga e desliga sozinha — é defeito grave?",
		a: "Geralmente são capacitores estufados na fonte (R$ 250–400) ou superaquecimento da placa principal. Em alguns casos, basta atualização de firmware. O diagnóstico identifica a causa exata antes de qualquer troca.",
		msg: "Olá! Minha TV liga e desliga sozinha. Quero um diagnóstico."
	},
	{
		q: "Vocês atendem qual região?",
		a: "Coleta + diagnóstico + orçamento (R$ 90, sem compromisso) em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Outras cidades sob consulta no WhatsApp.",
		msg: "Olá! Quero saber se vocês atendem minha cidade para conserto de TV."
	}
];
var TVFAQ = () => {
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQ.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "faq-tv",
		className: "py-12 md:py-16 bg-muted/30 scroll-mt-20",
		"aria-labelledby": "tv-faq-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "text-center mb-6 md:mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "tv-faq-title",
						className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-2",
						children: "Perguntas frequentes — Conserto de TV"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm md:text-base",
						children: "Sem imagem, listras, tela quebrada, backlight queimado e mais. Toque na pergunta para abrir."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: FAQ.map((f, idx) => {
						const href = `${WHATSAPP}?text=${encodeURIComponent(f.msg)}`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group bg-card border border-border/60 rounded-xl p-4 md:p-5 [&_summary::-webkit-details-marker]:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex items-start justify-between gap-3 cursor-pointer list-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-sm md:text-base text-foreground",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5 transition-transform group-open:rotate-180" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 text-sm text-muted-foreground leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: f.a }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => trackWhatsApp({
										surface: "tv_faq",
										label: f.q.slice(0, 60),
										service: "Conserto de TV",
										equipmentType: "TV",
										placement: "faq"
									}),
									className: "inline-flex items-center gap-1.5 mt-3 text-primary font-semibold hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Pedir orçamento desse defeito"]
								})]
							})]
						}, f.q);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-center text-xs text-muted-foreground",
					children: [
						"Diagnóstico de R$ 90 abatido se aprovar o conserto. Veja os",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/termos-orcamento-pre-aprovado",
							className: "underline",
							children: "Termos"
						}),
						" (CDC)."
					]
				})
			]
		})]
	});
};
var STEPS = [
	{
		icon: Truck,
		label: "Coleta / visita técnica",
		range: "1 a 3 dias úteis",
		factors: [
			"Distância (Curitiba e RM x interior)",
			"Janela escolhida (manhã, tarde, fim de semana)",
			"Disponibilidade do prestador parceiro"
		]
	},
	{
		icon: ClipboardCheck,
		label: "Diagnóstico técnico",
		range: "1 a 5 dias úteis",
		factors: [
			"Tipo de falha (placa, T-CON, backlight, painel)",
			"Necessidade de testes adicionais",
			"Acesso a manuais/diagrama do modelo"
		]
	},
	{
		icon: Wrench,
		label: "Reparo / troca de peças",
		range: "5 a 45 dias úteis",
		factors: [
			"Disponibilidade da peça (estoque local x importada)",
			"Modelo da TV (linhas Samsung, LG, Sony, TCL/Roku, AOC, Philco etc.)",
			"Aprovação do orçamento pelo cliente",
			"Garantia do fabricante (se aplicável)"
		]
	},
	{
		icon: ClipboardCheck,
		label: "Testes finais e burn-in",
		range: "1 a 3 dias úteis",
		factors: ["Estabilização do painel após reparo", "Verificação de imagem, som e portas (HDMI/USB)"]
	},
	{
		icon: Truck,
		label: "Entrega ou retirada",
		range: "1 a 4 dias úteis",
		factors: ["Cidade e bairro de entrega", "Embalagem segura para transporte"]
	}
];
var TVRepairTimeline = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "prazos-tv",
		className: "py-12 md:py-16 bg-background scroll-mt-20",
		"aria-labelledby": "prazos-tv-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "text-center mb-6 md:mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary px-3 py-1 text-xs font-semibold mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), "Prazo total: 15 a 60 dias úteis"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "prazos-tv-title",
							className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-2",
							children: "Quanto tempo leva o conserto da TV?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-sm md:text-base",
							children: "Veja a duração típica de cada etapa e o que pode alterar o prazo."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:block overflow-x-auto rounded-xl border border-border/60 bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left px-4 py-3 font-semibold",
									children: "Etapa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left px-4 py-3 font-semibold w-44",
									children: "Prazo típico"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left px-4 py-3 font-semibold",
									children: "O que pode alterar"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: STEPS.map(({ icon: Icon, label, range, factors }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-border/60 align-top",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 font-semibold text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary shrink-0" }), label]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-foreground/90 tabular-nums",
									children: range
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "list-disc pl-4 space-y-0.5",
										children: factors.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: f }, f))
									})
								})
							]
						}, label)) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:hidden space-y-3",
					children: STEPS.map(({ icon: Icon, label, range, factors }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-border/60 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex items-start justify-between gap-2 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-semibold text-sm text-foreground inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary shrink-0" }), label]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold rounded-full bg-secondary/15 text-secondary border border-secondary/30 px-2 py-0.5 whitespace-nowrap",
								children: range
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-xs text-muted-foreground list-disc pl-4 space-y-0.5",
							children: factors.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: f }, f))
						})]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 text-xs text-muted-foreground text-center inline-flex items-start gap-1.5 justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-3.5 w-3.5 shrink-0 mt-0.5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Prazos estimados em dias ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "úteis" }),
						". Reparos com peça importada ou painel descontinuado podem ultrapassar 60 dias — você é avisado antes de qualquer cobrança extra."
					] })]
				})
			]
		})
	});
};
/**
* Service + LocalBusiness JSON-LD para a página de Conserto de TV.
* Renderizado uma única vez por página (em ConsertoTV.tsx). Validado em
* src/test/tvRepairSchema.test.ts (estrutura mínima para Rich Results).
*/
var SERVICE_AREAS = [
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo",
	"Piraquara"
];
var buildTVServiceSchema = () => ({
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Conserto de TV em Curitiba e Região Metropolitana",
	serviceType: "Conserto de TV LED, OLED, QLED e Smart TV",
	description: "Assistência técnica especializada em TVs Samsung, LG, Sony, TCL/Roku, AOC, Philco e Philips. Diagnóstico, troca de placa, T-CON, backlight, fonte e painel. Coleta e entrega em Curitiba e RM.",
	areaServed: SERVICE_AREAS.map((c) => ({
		"@type": "City",
		name: c
	})),
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		image: "https://www.mestredosservicos.com.br/og-image.jpg",
		telephone: NAP.telephone,
		priceRange: NAP.priceRange,
		address: {
			"@type": "PostalAddress",
			addressLocality: "Curitiba",
			addressRegion: "PR",
			addressCountry: "BR"
		},
		aggregateRating: {
			"@type": "AggregateRating",
			ratingValue: "4.9",
			reviewCount: "500"
		},
		url: "https://www.mestredosservicos.com.br/equipamentos/conserto-tv"
	},
	offers: {
		"@type": "Offer",
		priceCurrency: "BRL",
		price: "99.99",
		availability: "https://schema.org/InStock",
		url: "https://www.mestredosservicos.com.br/equipamentos/conserto-tv"
	}
});
var TVRepairSchema = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
	type: "application/ld+json",
	children: JSON.stringify(buildTVServiceSchema())
});
var ConsertoTV = () => {
	const data = equipmentData.tv;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de TV Curitiba | LED, LCD, Smart TV | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de TV em Curitiba e região. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-tv"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		icon: Tv,
		description: "Assistência técnica especializada em conserto de TV LED, LCD e Smart TV de todas as marcas. Diagnóstico preciso e garantia.",
		problems: data.problems,
		brands: data.brands,
		equipmentType: "TV",
		extraContent: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVDefectsDetail, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVRepairTimeline, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVFAQ, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVRepairSchema, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextualServiceLinks, {
				title: "Reparos relacionados",
				links: [
					{
						to: "/reparo-placa-de-video",
						anchor: "Reparo de placa (BGA e micro-soldagem)",
						hint: "Quando o defeito está na placa e não no painel."
					},
					{
						to: "/conserto-tv-curitiba",
						anchor: "Conserto de TV em Curitiba",
						hint: "Atendimento na capital com visita técnica."
					},
					{
						to: "/servicos/conserto-monitor",
						anchor: "Conserto de monitor",
						hint: "Monitores LED, IPS e gamer com o mesmo processo."
					},
					{
						to: "/assistencia-premium",
						anchor: "Assistência premium em eletrônicos",
						hint: "Casos avançados de placa e componentes."
					}
				]
			})
		] })
	})] });
};
var SplitComponent = ConsertoTV;
//#endregion
export { SplitComponent as component };
