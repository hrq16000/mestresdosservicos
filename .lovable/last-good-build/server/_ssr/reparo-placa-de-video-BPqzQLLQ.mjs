import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as getUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { A as trackWhatsApp, t as appendUtms } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Mn as Cpu, Yn as Check, n as X, r as Wrench } from "../_libs/lucide-react.mjs";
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
//#region node_modules/.nitro/vite/services/ssr/assets/reparo-placa-de-video-CSvB-6mk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/reparo-placa-de-video";
var WPP = "5541997452053";
var TOC = [
	{
		id: "escopo",
		label: "Valor, prazo e escopo"
	},
	{
		id: "provas",
		label: "Provas reais de bancada"
	},
	{
		id: "garantia",
		label: "Garantia de 90 dias e limites"
	},
	{
		id: "monitor",
		label: "Quando o problema é do monitor"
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
	"Diagnóstico eletrônico em bancada com fonte de laboratório",
	"Medição de trilhas, capacitores, VRM e linhas de alimentação",
	"Limpeza técnica, retrabalho de solda e troca de componentes discretos",
	"Relatório do que foi encontrado e orçamento por escrito antes do reparo"
];
var NAO_INCLUSO = [
	"Componentes e peças (GPU, VRAM, controladores) — cobrados à parte",
	"Placas com dano físico severo, corrosão ou trilhas irrecuperáveis",
	"Equipamentos em garantia de fábrica ou com lacre do fabricante",
	"Ganho de desempenho, overclock ou recuperação de dados"
];
var CHECKLIST = [
	"Inspeção visual sob microscópio e registro fotográfico do estado de entrada",
	"Medição de consumo em curto e verificação das linhas de alimentação",
	"Teste de vídeo em bancada com saída HDMI e DisplayPort",
	"Stress test de no mínimo 60 minutos com monitoramento de temperatura",
	"Foto do teste final com o defeito descrito na ordem de serviço resolvido"
];
var RECUSA = [
	"Placa com corrosão severa, trilhas rompidas em multicamadas ou reparo anterior malfeito",
	"Custo de componente próximo ao valor de uma placa equivalente no mercado",
	"Equipamento sem identificação de modelo ou sem mídias (fotos/vídeo) do defeito",
	"Casos em que o teste inicial indica falha de painel/monitor e não de placa"
];
var GARANTIA_COBRE = [
	"Mão de obra executada sobre o defeito descrito na ordem de serviço",
	"Componente substituído durante o reparo aprovado",
	"Retorno do mesmo sintoma dentro dos 90 dias, sem custo de diagnóstico"
];
var GARANTIA_NAO_COBRE = [
	"Novos defeitos, quedas, líquidos e surtos elétricos",
	"Mau uso, overclock, montagem inadequada ou fonte de alimentação defeituosa",
	"Intervenção de terceiros ou remoção do lacre de serviço",
	"Desgaste natural de componentes não relacionados ao reparo"
];
var FAQ = [
	{
		q: "Quanto custa o reparo de placa em Curitiba?",
		a: "O diagnóstico técnico parte de R$ 99,99 (até 30 minutos de bancada) e é abatido quando o reparo é aprovado. Reparos eletrônicos em nível de componente têm valor mínimo pré-aprovado de R$ 299,99. Componentes são orçados à parte, sempre com autorização por escrito no WhatsApp."
	},
	{
		q: "Como funciona o aceite e a recusa do orçamento?",
		a: "Após o diagnóstico enviamos o laudo e o valor por escrito. Você aprova ou recusa em até 24 horas úteis após a coleta, sem compromisso. Em caso de recusa é cobrada apenas a taxa mínima de diagnóstico de R$ 99,99."
	},
	{
		q: "O que a garantia de 90 dias cobre?",
		a: "Cobre a mão de obra executada e o componente substituído, exclusivamente sobre o defeito descrito na ordem de serviço. Não cobre novos defeitos, quedas, líquidos, surtos elétricos, mau uso ou intervenção de terceiros."
	},
	{
		q: "Minha placa de vídeo não dá imagem. É placa ou monitor?",
		a: "Testamos os dois caminhos. Se a placa gera vídeo em bancada com monitor de referência, o problema tende a ser do monitor — nesse caso o atendimento segue pela página de conserto de monitor. Se não há saída de vídeo em nenhum monitor, o reparo é eletrônico em nível de placa."
	},
	{
		q: "Preciso enviar fotos e vídeo antes?",
		a: "Sim. Fotos do modelo, da etiqueta e um vídeo curto do defeito são obrigatórios para validar o escopo, garantir o valor informado e evitar deslocamento desnecessário."
	}
];
var SINTOMAS = [
	"Não dá vídeo",
	"Artefatos na imagem",
	"Superaquecimento / desliga",
	"Não é reconhecida pelo sistema",
	"Coolers não giram",
	"Sinal de queima / cheiro"
];
var ReparoPlacaDeVideo = () => {
	const loc = getUserLocation();
	const [modelo, setModelo] = (0, import_react.useState)("");
	const [sintoma, setSintoma] = (0, import_react.useState)("");
	const [detalhes, setDetalhes] = (0, import_react.useState)("");
	const waHref = (0, import_react.useMemo)(() => {
		const linhas = [
			"Olá! Quero *reparo de placa* (vídeo/mãe/eletrônica).",
			modelo.trim() ? `*Modelo:* ${modelo.trim().slice(0, 80)}` : "",
			sintoma ? `*Sintoma:* ${sintoma}` : "",
			detalhes.trim() ? `*Detalhes:* ${detalhes.trim().slice(0, 200)}` : "",
			locationLine(loc?.city || "", loc?.neighborhood),
			"*Valor inicial:* diagnóstico a partir de R$ 99,99 (até 30 min), abatido no reparo aprovado. Mínimo pré-aprovado de reparo: R$ 299,99.",
			"Vou enviar fotos do modelo/etiqueta e um vídeo curto do defeito agora."
		].filter(Boolean);
		return appendUtms(`https://wa.me/${WPP}?text=${encodeURIComponent(linhas.join("\n"))}`);
	}, [
		modelo,
		sintoma,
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Reparo de Placa de Vídeo em Curitiba | Diagnóstico R$ 99,99" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Reparo de placa de vídeo, placa-mãe e eletrônica em Curitiba: sem vídeo, artefatos, superaquecimento. Diagnóstico a partir de R$ 99,99 e garantia de 90 dias."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: `${SITE}${PATH}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Reparo de Placa de Vídeo em Curitiba"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: `${SITE}${PATH}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Service",
				name: "Reparo de placa (vídeo, mãe e eletrônica)",
				serviceType: "Reparo eletrônico em nível de componente",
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
						description: "Diagnóstico técnico de até 30 minutos, abatido no reparo aprovado. Reparo com mínimo pré-aprovado de R$ 299,99."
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
						className: "bg-hero py-10 md:py-14",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-14 h-14 mx-auto mb-3 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-7 w-7 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3",
										children: "Reparo de Placa de Vídeo e Eletrônica em Curitiba"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary-foreground/85 mb-5",
										children: [
											"Placa sem vídeo, com artefatos, superaquecendo ou que não é reconhecida. Diagnóstico técnico ",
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
										className: "mt-5 text-left"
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
												children: "Diagnóstico técnico, abatido no reparo aprovado. Reparo com mínimo pré-aprovado de R$ 299,99. Componentes à parte."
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
												children: "Diagnóstico em bancada. Aceite ou recusa em até 24 horas úteis após a coleta."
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
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-4 w-4 text-primary" }), " Observações"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-2 text-sm list-disc pl-5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Em caso de desistência após a coleta, é cobrada apenas a taxa mínima de diagnóstico de R$ 99,99." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Orçamento sempre por escrito antes de qualquer execução." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Garantia de 90 dias sobre a mão de obra executada e a peça substituída." })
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
							title: "Provas reais de bancada em Curitiba",
							description: "Registros próprios de atendimentos: bancada, medições e teste final. Sem imagens geradas por IA."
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
									children: CHECKLIST.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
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
									children: RECUSA.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
									}, t))
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "garantia",
						className: "scroll-mt-24 py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: "Garantia de 90 dias: o que cobre e quando não se aplica"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-sm mb-6 max-w-3xl",
									children: "A garantia é delimitada ao defeito descrito na ordem de serviço. Não é uma garantia universal sobre o equipamento inteiro."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "O que a garantia cobre"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: GARANTIA_COBRE.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
											}, t))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "Quando a garantia não se aplica"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: GARANTIA_NAO_COBRE.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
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
						id: "monitor",
						className: "scroll-mt-24 py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: "Quando o problema é do monitor, e não da placa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-sm mb-5 max-w-3xl",
									children: "Se a placa gera vídeo normalmente em um monitor de referência, a falha tende a estar na tela: backlight, fonte interna ou placa lógica do monitor. Nesse caso o atendimento correto é outro — evitamos coleta e custo desnecessários."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/servicos/conserto-monitor",
									className: "inline-flex items-center gap-2 rounded-xl border border-border/60 px-5 py-3 text-sm font-semibold hover:bg-muted",
									children: "Ver conserto de monitor →"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "agendamento",
						className: "scroll-mt-24 py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-2xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: "Triagem rápida e agendamento pelo WhatsApp"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-sm mb-5",
									children: "Preencha os campos abaixo: a mensagem já sai pronta com o resumo do defeito."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 rounded-xl border border-border/60 bg-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "modelo",
											children: "Modelo da placa / equipamento"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "modelo",
											value: modelo,
											onChange: (e) => setModelo(e.target.value),
											placeholder: "Ex.: RTX 3060 Ti Gigabyte / placa-mãe B450"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "sintoma",
											children: "Sintoma principal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2 mt-2",
											id: "sintoma",
											children: SINTOMAS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setSintoma(s),
												"aria-pressed": sintoma === s,
												className: `rounded-full border px-3 py-1.5 text-xs ${sintoma === s ? "border-primary bg-primary text-primary-foreground" : "border-border/60 hover:bg-muted"}`,
												children: s
											}, s))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "detalhes",
											children: "Detalhes (opcional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "detalhes",
											value: detalhes,
											onChange: (e) => setDetalhes(e.target.value),
											placeholder: "Quando começou, se houve queda/surto, o que já foi testado"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, { step: "orcamento" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: waHref,
											target: "_blank",
											rel: "noopener noreferrer",
											onClick: () => trackWhatsApp({
												label: "reparo_placa_form",
												surface: "reparo_placa_page"
											}),
											className: "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Enviar no WhatsApp"]
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq",
						className: "scroll-mt-24 py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6",
								children: "Perguntas frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/60 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: f.a
									})]
								}, f.q))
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
var SplitComponent = ReparoPlacaDeVideo;
//#endregion
export { SplitComponent as component };
