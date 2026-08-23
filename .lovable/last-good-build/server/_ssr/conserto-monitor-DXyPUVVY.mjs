import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as getUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { A as trackWhatsApp, t as appendUtms } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Yn as Check, _t as Monitor, n as X, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { n as locationLine } from "./whatsappTemplates-DNM8ex5g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-monitor-CzQgm7Gb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/servicos/conserto-monitor";
var WPP = "5541997452053";
var TOC = [
	{
		id: "escopo",
		label: "Valor, prazo e escopo"
	},
	{
		id: "gamer",
		label: "Monitor gamer: o que é possível"
	},
	{
		id: "provas",
		label: "Provas reais de atendimento"
	},
	{
		id: "garantia",
		label: "Garantia de 90 dias e limites"
	},
	{
		id: "placa",
		label: "Quando a falha é de placa"
	},
	{
		id: "agendamento",
		label: "Agendamento pelo WhatsApp"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
var INCLUSO = [
	"Diagnóstico técnico com testes de imagem, backlight e sinal",
	"Limpeza interna e reaperto de conectores",
	"Teste com fonte e cabo alternativos (HDMI/DisplayPort)",
	"Relatório do que foi encontrado e orçamento antes do reparo"
];
var NAO_INCLUSO = [
	"Peças (fonte, placa lógica, backlight, painel) — cobradas à parte",
	"Troca de painel/tela trincada (orçamento personalizado)",
	"Monitores em garantia de fábrica ou com lacre do fabricante",
	"Recuperação de dados de equipamentos conectados"
];
var ACRESCIMOS = [
	"Atendimento fora de Curitiba: deslocamento conforme distância",
	"Urgência fora do horário comercial e finais de semana",
	"Monitores acima de 32\" ou fixados em suporte alto (necessita apoio)"
];
var FAQ = [
	{
		q: "Quanto custa o conserto de monitor em Curitiba?",
		a: "O diagnóstico técnico parte de R$ 99,99 (até 30 minutos de bancada) e já é abatido quando o reparo é aprovado. Peças são orçadas à parte e só compramos após sua autorização por escrito no WhatsApp."
	},
	{
		q: "Em quanto tempo fica pronto?",
		a: "O diagnóstico inicial leva até 30 minutos. Reparos simples (fonte, capacitores, conectores) costumam ficar prontos em 1 a 3 dias úteis, dependendo da disponibilidade da peça."
	},
	{
		q: "Meu monitor liga mas não mostra imagem. Tem conserto?",
		a: "Na maioria dos casos sim. Monitor que acende o LED e não mostra imagem normalmente é falha de backlight, fonte ou placa lógica. Enviando uma foto da tela ligada no escuro conseguimos pré-diagnosticar antes da visita."
	},
	{
		q: "Vocês trocam a tela trincada do monitor?",
		a: "Painel trincado exige orçamento personalizado, porque o valor do painel costuma se aproximar do preço de um monitor novo. Informamos o custo real e você decide sem compromisso."
	},
	{
		q: "Precisa mesmo enviar fotos ou vídeo antes?",
		a: "Sim. Fotos do modelo, da etiqueta traseira e um vídeo curto do defeito são obrigatórios para validar o escopo, garantir o preço informado e evitar deslocamento desnecessário."
	},
	{
		q: "Quando é necessária visita técnica ou orçamento personalizado?",
		a: "Quando há suspeita de painel danificado, monitores profissionais/curvos acima de 32\", instalações em bancada empresarial ou parque com vários equipamentos. Nesses casos agendamos inspeção e o orçamento sai por escrito antes de qualquer execução."
	},
	{
		q: "Conserto de monitor gamer mantém a taxa de atualização e o HDR originais?",
		a: "Não prometemos manter ou recuperar Hz, HDR, sincronização adaptativa ou fidelidade de cor. Esses recursos dependem do painel e do firmware do fabricante. Reparamos falhas elétricas e eletrônicas (fonte, backlight, conectores, placa lógica) e informamos por escrito o que não é recuperável."
	},
	{
		q: "Quando o problema é resolvido em nível de placa?",
		a: "Quando a falha está na placa lógica, na fonte interna ou no controlador de imagem (curto, capacitor estufado, trilha rompida, componente queimado). Nesses casos o serviço segue como reparo eletrônico em nível de componente — veja a página de conserto de placa."
	},
	{
		q: "O que a garantia de 90 dias cobre no conserto de monitor?",
		a: "Cobre a mão de obra executada e a peça substituída, exclusivamente sobre o defeito descrito na ordem de serviço. Não cobre novos defeitos, mau uso, queda, líquidos, surtos elétricos, painel trincado, intervenção de terceiros ou remoção do lacre de serviço."
	}
];
var SINTOMAS = [
	"Não liga",
	"Liga mas sem imagem",
	"Imagem piscando / tremendo",
	"Manchas ou linhas na tela",
	"Tela trincada",
	"Sem sinal / conector"
];
var ConsertoMonitor = () => {
	const loc = getUserLocation();
	const [modelo, setModelo] = (0, import_react.useState)("");
	const [sintoma, setSintoma] = (0, import_react.useState)("");
	const [mostraImagem, setMostraImagem] = (0, import_react.useState)("");
	const [detalhes, setDetalhes] = (0, import_react.useState)("");
	const waHref = (0, import_react.useMemo)(() => {
		const linhas = [
			"Olá! Quero *conserto de monitor*.",
			modelo.trim() ? `*Modelo:* ${modelo.trim().slice(0, 80)}` : "",
			sintoma ? `*Sintoma:* ${sintoma}` : "",
			mostraImagem ? `*Mostra imagem?* ${mostraImagem === "sim" ? "Sim" : "Não"}` : "",
			detalhes.trim() ? `*Detalhes:* ${detalhes.trim().slice(0, 200)}` : "",
			locationLine(loc?.city || "", loc?.neighborhood),
			"*Valor inicial:* diagnóstico a partir de R$ 99,99 (até 30 min), abatido no reparo aprovado.",
			"Vou enviar fotos do modelo/etiqueta e um vídeo curto do defeito agora."
		].filter(Boolean);
		return appendUtms(`https://wa.me/${WPP}?text=${encodeURIComponent(linhas.join("\n"))}`);
	}, [
		modelo,
		sintoma,
		mostraImagem,
		detalhes,
		loc?.city,
		loc?.neighborhood
	]);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Monitor em Curitiba | Diagnóstico R$ 99,99" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de monitor em Curitiba e região: monitor que não liga, sem imagem, piscando ou com manchas. Diagnóstico a partir de R$ 99,99, abatido no reparo aprovado."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: `${SITE}${PATH}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Service",
				name: "Conserto de monitor",
				serviceType: "Conserto e manutenção de monitores",
				url: `${SITE}${PATH}`,
				areaServed: "Curitiba e Região Metropolitana",
				provider: {
					"@type": "LocalBusiness",
					name: "Mestre dos Serviços",
					telephone: "+5541997452053",
					areaServed: "Curitiba"
				},
				offers: {
					"@type": "Offer",
					priceSpecification: {
						"@type": "PriceSpecification",
						price: "99.99",
						priceCurrency: "BRL",
						valueAddedTaxIncluded: true,
						description: "Diagnóstico técnico de até 30 minutos, abatido no reparo aprovado."
					}
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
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
						className: "bg-hero py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-8 w-8 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3",
										children: "Conserto de Monitor em Curitiba e Região"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary-foreground/85 mb-6",
										children: [
											"Monitor que não liga, liga sem imagem, pisca ou apresenta manchas. Diagnóstico técnico ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "a partir de R$ 99,99" }),
											" (até 30 minutos), abatido quando o reparo é aprovado."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#agendamento",
										className: "inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Agendar pelo WhatsApp"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {
										tone: "onDark",
										className: "mt-6 text-left"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-6 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "escopo",
						className: "scroll-mt-24 py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-6",
									children: "Valor inicial, tempo estimado e escopo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2 mb-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-muted/40 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Valor inicial"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-2xl font-bold",
												children: "R$ 99,99"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Diagnóstico técnico, abatido no reparo aprovado. Peças à parte."
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-muted/40 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Tempo estimado"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-display text-2xl font-bold inline-flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-5 w-5 text-primary" }), " até 30 min"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Diagnóstico em bancada. Reparo em 1 a 3 dias úteis conforme a peça."
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border/60 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-3",
												children: "O que está incluso"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-2 text-sm",
												children: INCLUSO.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
												}, i))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border/60 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-3",
												children: "O que não está incluso"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-2 text-sm",
												children: NAO_INCLUSO.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
												}, i))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border/60 p-4 md:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "font-semibold mb-3 inline-flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-4 w-4 text-primary" }), " Acréscimos e observações"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-2 text-sm list-disc pl-5",
												children: [
													ACRESCIMOS.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: i }, i)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
														"Painel trincado, monitores profissionais e parques com vários equipamentos seguem para ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "visita técnica / orçamento personalizado" }),
														", com valor por escrito antes de qualquer execução."
													] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Garantia de 90 dias sobre a mão de obra executada." })
												]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
									step: "orcamento",
									className: "mt-6"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						id: "provas",
						className: "scroll-mt-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
							city: "Curitiba",
							count: 4,
							title: "Provas reais de atendimento em Curitiba",
							description: "Registros próprios de atendimentos: bancada, testes e instalação. Sem imagens geradas por IA."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl grid gap-4 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border/60 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold mb-3",
									children: "Checklist do teste final (registrado em foto)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2 text-sm",
									children: [
										"Ligamento e retenção de imagem por, no mínimo, 60 minutos em bancada",
										"Teste de tela cheia em branco, preto e cores sólidas para pixels e manchas",
										"Teste de backlight em ambiente escuro (uniformidade e vazamento)",
										"Teste de entrada HDMI e DisplayPort com cabo e fonte alternativos",
										"Medição da fonte interna e conferência de aquecimento após o reparo"
									].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
									}, t))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border/60 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold mb-3",
									children: "O que podemos recusar (e informamos antes)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2 text-sm",
									children: [
										"Painel trincado, com infiltração ou manchas físicas irreversíveis",
										"Equipamento com oxidação severa ou reparo anterior malfeito",
										"Monitores em garantia de fábrica ou com lacre do fabricante",
										"Casos em que o custo da peça se aproxima do valor de um aparelho novo"
									].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
									}, t))
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "gamer",
						className: "scroll-mt-24 py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: "Monitor gamer: o que é possível e o que não prometemos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-sm mb-6 max-w-3xl",
									children: "Atendemos monitores gamer (144 Hz, 165 Hz, curvos, ultrawide) com o mesmo processo de bancada. O reparo é elétrico e eletrônico — não altera nem restaura características do painel definidas pelo fabricante."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "O que conseguimos tratar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: [
												"Monitor gamer que não liga ou entra em ciclo de reinício",
												"Falha de fonte interna, capacitores e conectores de alimentação",
												"Backlight apagado com imagem visível apenas sob lanterna",
												"Entradas HDMI/DisplayPort com mau contato ou sem sinal"
											].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
											}, t))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "O que não prometemos"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: [
												"Manter, recuperar ou aumentar taxa de atualização (Hz)",
												"Restaurar HDR, sincronização adaptativa ou perfil de cor de fábrica",
												"Corrigir ghosting, uniformidade ou pixels mortos do painel",
												"Substituir painel gamer sem orçamento personalizado por escrito"
											].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
											}, t))
										})]
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "garantia",
						className: "scroll-mt-24 py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: "Garantia de 90 dias: o que cobre e quando não se aplica"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "Coberto por 90 dias"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: [
												"Mão de obra executada sobre o defeito descrito na ordem de serviço",
												"Peça substituída por nós, no mesmo ponto de falha",
												"Reincidência do mesmo sintoma dentro do prazo, sem custo de nova bancada"
											].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
											}, t))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "Não coberto"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: [
												"Defeito diferente do registrado na ordem de serviço",
												"Queda, impacto, líquidos, umidade, insetos ou mau uso",
												"Surto elétrico, raio ou instalação elétrica irregular no local",
												"Painel trincado ou degradação natural do painel e do backlight",
												"Abertura, intervenção de terceiros ou remoção do lacre de serviço"
											].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
											}, t))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-xs text-muted-foreground",
									children: "A garantia é registrada por escrito na ordem de serviço, com data e descrição do reparo. Não há garantia universal sobre o equipamento inteiro — apenas sobre o que foi executado."
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "placa",
						className: "scroll-mt-24 py-10 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border/60 bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "A falha é do monitor ou da placa?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mb-4",
										children: "Se o monitor liga e responde em outro computador, o problema costuma estar na placa de vídeo ou na placa-mãe do seu PC. Nesses casos o atendimento correto é reparo eletrônico em nível de componente, não conserto de monitor."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/reparo-placa-de-video",
										className: "inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4",
										children: "Ver conserto de placa (vídeo, mãe e eletrônica) →"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "agendamento",
						className: "scroll-mt-24 py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-2xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-2",
									children: "Agendamento pelo WhatsApp"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6 text-sm",
									children: "Preencha os campos e a mensagem já sai pronta com modelo, sintoma, cidade e o valor inicial. Em seguida envie as fotos e o vídeo do defeito."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 rounded-2xl border border-border/60 p-5 bg-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "mon-modelo",
											children: "Modelo do monitor"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "mon-modelo",
											value: modelo,
											onChange: (e) => setModelo(e.target.value),
											placeholder: "Ex.: Dell P2419H, LG 24MK430, AOC 27G2",
											maxLength: 80
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "mon-sintoma",
											children: "Sintoma principal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "mon-sintoma",
											value: sintoma,
											onChange: (e) => setSintoma(e.target.value),
											className: "mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Selecione…"
											}), SINTOMAS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: s,
												children: s
											}, s))]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "text-sm font-medium",
											children: "O monitor mostra imagem?"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 flex gap-2",
											children: ["sim", "nao"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setMostraImagem(v),
												"aria-pressed": mostraImagem === v,
												className: `rounded-full border px-4 py-1.5 text-sm transition-colors ${mostraImagem === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:bg-muted"}`,
												children: v === "sim" ? "Sim, mostra" : "Não mostra"
											}, v))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "mon-detalhes",
											children: "Detalhes adicionais"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "mon-detalhes",
											value: detalhes,
											onChange: (e) => setDetalhes(e.target.value),
											placeholder: "Quando começou, se houve queda de energia, se já foi consertado antes…",
											maxLength: 200,
											rows: 3
										})] }),
										loc?.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												"Local detectado: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [loc.neighborhood ? `${loc.neighborhood}, ` : "", loc.city] }),
												" — vai junto na mensagem."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, { step: "agendamento" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											size: "lg",
											className: "w-full gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: waHref,
												target: "_blank",
												rel: "noopener noreferrer",
												"data-no-quiz": "true",
												"data-wa-source": "conserto_monitor_form",
												"data-service": "Conserto de monitor",
												"data-city": loc?.city || "",
												"data-neighborhood": loc?.neighborhood || "",
												onClick: () => trackWhatsApp({
													surface: "conserto_monitor_form",
													service: "Conserto de monitor",
													equipmentType: "Monitor",
													placement: "form",
													city: loc?.city,
													neighborhood: loc?.neighborhood,
													label: sintoma || "sem_sintoma"
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Enviar no WhatsApp com meus dados"]
											})
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq",
						className: "scroll-mt-24 py-12 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6",
								children: "Perguntas frequentes sobre conserto de monitor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "rounded-xl border border-border/60 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer font-semibold",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: f.a
									})]
								}, f.q))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold mb-4",
								children: "Serviços relacionados"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/manutencao-notebook",
										className: "rounded-xl border border-border/60 p-4 text-center hover:bg-muted",
										children: "Manutenção de Notebook"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/upgrade-hardware",
										className: "rounded-xl border border-border/60 p-4 text-center hover:bg-muted",
										children: "Upgrade de Hardware"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/informatica",
										className: "rounded-xl border border-border/60 p-4 text-center hover:bg-muted",
										children: "TI & Informática"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/reparo-placa-de-video",
										className: "rounded-xl border border-border/60 p-4 text-center hover:bg-muted sm:col-span-3",
										children: "Conserto de placa de vídeo e placa-mãe"
									})
								]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = ConsertoMonitor;
//#endregion
export { SplitComponent as component };
