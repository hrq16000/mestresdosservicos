import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { L as Settings, P as ShieldCheck, Yn as Check, v as Tv, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as PrecisoTecnicoBanner } from "./PrecisoTecnicoBanner-Bbp5g5GR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AssistenciaTecnica-19F_rxvp.js
var import_jsx_runtime = require_jsx_runtime();
var AssistenciaTecnica = () => {
	const services = [
		"Conserto de geladeira",
		"Conserto de máquina de lavar",
		"Conserto de micro-ondas",
		"Conserto de fogão e cooktop",
		"Conserto de ar-condicionado",
		"Conserto de TV (LED, LCD, Smart)",
		"Conserto de som e home theater",
		"Conserto de aspirador de pó",
		"Conserto de liquidificador e batedeira",
		"Conserto de furadeira e parafusadeira",
		"Conserto de serra elétrica",
		"Conserto de lixadeira e esmerilhadeira",
		"Manutenção preventiva",
		"Diagnóstico de defeitos"
	];
	const benefits = [
		"Linha branca: geladeira, freezer, máquina de lavar, secadora, fogão",
		"Linha marrom: TV, som, DVD, home theater, videogame",
		"Eletrodomésticos: micro-ondas, aspirador, liquidificador, batedeira",
		"Ferramentas: furadeira, serra, lixadeira, parafusadeira, esmerilhadeira",
		"Diagnóstico preciso antes do conserto",
		"Peças originais e de qualidade",
		"Garantia no serviço executado",
		"Atendimento residencial e comercial"
	];
	const priceTable = [
		{
			item: "Diagnóstico em bancada (linha marrom/eletrônicos)",
			price: "R$ 99,99",
			note: "Abatido do conserto quando aprovado"
		},
		{
			item: "Visita técnica em domicílio (linha branca)",
			price: "R$ 299,00",
			note: "Até 2h de atendimento, taxa abatida no reparo"
		},
		{
			item: "Troca de resistência / termostato (lava e seca, forno)",
			price: "R$ 349,00",
			note: "Peça sob orçamento"
		},
		{
			item: "Reparo de placa eletrônica (micro-ondas, lavadora)",
			price: "R$ 399,00",
			note: "Após diagnóstico em bancada"
		},
		{
			item: "Conserto de fonte / backlight de TV",
			price: "R$ 449,00",
			note: "Painel danificado é orçado à parte"
		},
		{
			item: "Recarga de gás e higienização de ar-condicionado",
			price: "R$ 499,00",
			note: "Split até 12.000 BTUs"
		}
	];
	const faqs = [
		{
			question: "Quanto custa o diagnóstico de um eletrodoméstico em Curitiba?",
			answer: "O diagnóstico em bancada custa R$ 99,99 e a visita técnica em domicílio R$ 299,00 (até 2h). Nos dois casos a taxa é abatida do valor do conserto quando o orçamento é aprovado. Você recebe o orçamento por escrito antes de qualquer execução."
		},
		{
			question: "Vocês consertam linha branca e linha marrom?",
			answer: "Sim. Atendemos geladeira, freezer, lava-roupas, lava e seca, fogão, cooktop e micro-ondas (linha branca) e também TV, som, home theater e videogame (linha marrom), além de ferramentas elétricas como furadeira, serra e lixadeira."
		},
		{
			question: "Qual é a garantia do conserto?",
			answer: "Consertos a partir de R$ 300 têm 90 dias de garantia em mão de obra. As peças seguem a garantia do fabricante (mínimo de 90 dias, conforme art. 26 do CDC). Reincidência do mesmo defeito dentro do prazo é corrigida sem custo."
		},
		{
			question: "Em quanto tempo o aparelho fica pronto?",
			answer: "Reparos simples em domicílio são concluídos na mesma visita. Serviços em bancada levam de 2 a 5 dias úteis, dependendo da disponibilidade da peça. Informamos o prazo junto com o orçamento."
		},
		{
			question: "Preciso enviar fotos ou vídeos antes do atendimento?",
			answer: "Sim. A triagem por foto/vídeo no WhatsApp é obrigatória: ela permite identificar o modelo, o sintoma e levar as peças corretas já na primeira visita, reduzindo custo e tempo de reparo."
		},
		{
			question: "Vocês atendem fora de Curitiba?",
			answer: "Atendemos Curitiba e região metropolitana: São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Deslocamentos acima de 20 km podem ter taxa adicional informada no orçamento."
		}
	];
	const relatedLinks = [
		{
			label: "FAQ - Assistência Técnica",
			href: "/faq-assistencia-tecnica"
		},
		{
			label: "Sobre Assistência Técnica",
			href: "/sobre-assistencia-tecnica"
		},
		{
			label: "Conserto de Geladeira",
			href: "/conserto-geladeira"
		},
		{
			label: "Conserto de Máquina de Lavar",
			href: "/conserto-maquina-de-lavar"
		},
		{
			label: "Conserto de TV",
			href: "/conserto-tv"
		},
		{
			label: "Conserto de Ar-Condicionado",
			href: "/conserto-ar-condicionado"
		},
		{
			label: "Conserto de Som e Áudio",
			href: "/conserto-som-audio"
		},
		{
			label: "Conserto de Micro System",
			href: "/conserto-micro-system"
		},
		{
			label: "Conserto de Caixa de Som",
			href: "/conserto-caixa-de-som"
		},
		{
			label: "Conserto de Fonte de Scooter",
			href: "/conserto-fonte-scooter"
		},
		{
			label: "Assistência Técnica Curitiba",
			href: "/assistencia-tecnica-curitiba"
		},
		{
			label: "Assistência Técnica São José dos Pinhais",
			href: "/assistencia-tecnica-sao-jose-dos-pinhais"
		},
		{
			label: "Assistência Técnica Pinhais",
			href: "/assistencia-tecnica-pinhais"
		},
		{
			label: "Assistência Técnica Colombo",
			href: "/assistencia-tecnica-colombo"
		},
		{
			label: "Assistência Técnica Araucária",
			href: "/assistencia-tecnica-araucaria"
		},
		{
			label: "Assistência Técnica Campo Largo",
			href: "/assistencia-tecnica-campo-largo"
		}
	];
	const extraSections = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "defeitos-comuns-tv",
		className: "py-16 bg-background scroll-mt-20",
		"aria-labelledby": "defeitos-comuns-tv-titulo",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 bg-secondary/15 text-secondary px-3 py-1.5 rounded-full text-sm font-medium mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tv, { className: "h-4 w-4" }), " TV LED, LCD e Smart"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "defeitos-comuns-tv-titulo",
						className: "font-display text-2xl md:text-3xl font-bold mb-3",
						children: "Defeitos comuns de TV e tela: como identificar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-2xl mx-auto",
						children: "Avaliamos sintomas antes de qualquer cobrança. Veja os casos mais frequentes que atendemos em Curitiba e região."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					{
						sintoma: "TV liga mas fica sem imagem (só som)",
						causas: "Backlight queimado (LEDs da tela), placa T-Con com defeito ou inversor falhando.",
						avaliacao: "Iluminamos a tela com lanterna; se enxergamos imagem fraca, é backlight. Caso contrário, testamos T-Con e fonte."
					},
					{
						sintoma: "Listras verticais ou horizontais na tela",
						causas: "Cabo flat solto/oxidado, T-Con com solda fria ou painel LCD/LED com falha física.",
						avaliacao: "Inspeção dos cabos flat e teste da T-Con. Se o painel estiver danificado fisicamente, indicamos a troca da tela."
					},
					{
						sintoma: "Tela quebrada, trincada ou com manchas escuras",
						causas: "Impacto, pressão localizada ou falha do painel (vazamento de cristal líquido).",
						avaliacao: "Avaliamos custo do painel novo vs. valor de mercado da TV — em muitos casos, vale mais a pena substituir o aparelho."
					},
					{
						sintoma: "TV reinicia sozinha ou não liga",
						causas: "Capacitores estufados na fonte, falha da placa principal ou superaquecimento.",
						avaliacao: "Medimos tensões da fonte e checamos capacitores. Conserto de fonte costuma ser viável; troca da placa principal depende do modelo."
					},
					{
						sintoma: "Cores invertidas, esverdeadas ou \"queimadas\"",
						causas: "Placa T-Con, cabo LVDS solto ou painel com falha de driver.",
						avaliacao: "Reassentamos cabos LVDS e testamos T-Con. Se persistir, é falha do painel (orçamento da tela)."
					},
					{
						sintoma: "Sem áudio mas com imagem normal",
						causas: "Saída de áudio da placa principal, alto-falantes queimados ou firmware travado.",
						avaliacao: "Atualização de firmware, teste com fone/caixa externa via P2 ou HDMI ARC e troca dos falantes se necessário."
					}
				].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "bg-card rounded-xl border border-border/50 p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-secondary mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-foreground",
								children: d.sintoma
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground mb-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Causas prováveis:"
								}),
								" ",
								d.causas
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Como avaliamos:"
								}),
								" ",
								d.avaliacao
							]
						})
					]
				}, d.sintoma))
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "garantia-conserto",
		className: "py-16 bg-muted/40 scroll-mt-20",
		"aria-labelledby": "garantia-conserto-titulo",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 bg-emerald-500/15 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Conforme o CDC"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "garantia-conserto-titulo",
							className: "font-display text-2xl md:text-3xl font-bold mb-3",
							children: "Garantia do conserto e condições de atendimento"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: "Avaliação sem compromisso e regras claras antes de qualquer execução."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card rounded-xl border border-border/50 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-semibold mb-2 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-emerald-600" }), " Orçamento sem compromisso"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "text-sm text-muted-foreground space-y-1.5 list-disc pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Diagnóstico inicial gratuito via WhatsApp por foto/vídeo." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Visita técnica em domicílio com taxa simbólica abatida do conserto se aprovado." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Você só paga após aprovar o orçamento por escrito (Pix, cartão ou dinheiro)." })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card rounded-xl border border-border/50 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-semibold mb-2 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-emerald-600" }), " Garantia a partir de R$ 300"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "text-sm text-muted-foreground space-y-1.5 list-disc pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "90 dias" }),
									" de garantia em mão de obra para consertos a partir de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 300" }),
									"."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Peças com garantia do fabricante (mínimo 90 dias, conforme art. 26 do CDC)." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Reincidência do mesmo defeito é coberta sem custo adicional dentro do prazo." })
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground text-center mt-6",
					children: "Garantia limitada a defeitos relacionados ao reparo executado. Mau uso, quedas, infiltração e violação por terceiros não estão cobertos. Termo de garantia entregue por e-mail/WhatsApp."
				})
			]
		})
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica Curitiba | Conserto de Eletrodomésticos | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em Curitiba e região. Conserto de eletrodomésticos, linha branca, linha marrom, eletrônicos e ferramentas. A partir de R$ 99,99. Ligue: WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/assistencia-tecnica"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Assistência Técnica",
		subtitle: "Conserto de eletrodomésticos, eletrônicos e ferramentas",
		description: "Assistência técnica especializada para linha branca (geladeira, máquina de lavar), linha marrom (TV, som), eletrodomésticos e conserto de ferramentas elétricas.",
		icon: Settings,
		services,
		benefits,
		relatedLinks,
		priceTable,
		faqs,
		offerMinPrice: 99.99,
		midSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrecisoTecnicoBanner, { variant: "default" }),
		extraSections,
		schemaData: {
			serviceName: "Assistência Técnica",
			serviceDescription: "Assistência técnica em Curitiba e região. Conserto de eletrodomésticos, linha branca, linha marrom, eletrônicos e ferramentas.",
			serviceUrl: "https://www.mestredosservicos.com.br/assistencia-tecnica",
			serviceType: "ApplianceRepair"
		}
	})] });
};
//#endregion
export { AssistenciaTecnica as default };
