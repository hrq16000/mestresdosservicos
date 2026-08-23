import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, gt as Music4 } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as assistencia_tecnica_default } from "./assistencia-tecnica-CTN40POh.mjs";
import { t as getImageCredit } from "./imageCredits-0lMdiBxV.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as AUDIO_TOPICS, t as AUDIO_LABOR_LINE } from "./audioRepair-DpbWZBEE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-som-audio-6dyG5Kol.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/conserto-som-audio`;
/** FAQ do hub — perguntas exclusivas, sem repetir as das páginas filhas. */
var HUB_FAQ = [
	{
		q: "Que tipos de equipamento de som vocês consertam em Curitiba?",
		a: "Atendemos micro system e mini system, rádios antigos e portáteis, som automotivo, caixas de som Bluetooth, ativas e de festa, amplificadores, receivers, mesas de som e fontes/carregadores de scooter, patinete e bike elétrica. Qualquer equipamento de áudio ou fonte chaveada pode ser avaliado em bancada."
	},
	{
		q: "Como funciona o valor de R$ 99,99 no conserto de som?",
		a: "R$ 99,99 é o valor inicial da mão de obra e cobre os primeiros 30 minutos de bancada, incluindo diagnóstico e reparos simples. Peças, componentes e serviços mais longos são orçados à parte e enviados por WhatsApp com foto do equipamento aberto, para aprovação antes de qualquer execução."
	},
	{
		q: "Preciso levar o equipamento ou vocês retiram?",
		a: "As duas formas funcionam. Equipamentos pequenos costumam ser entregues em bancada, e para caixas grandes, torres de som e amplificadores profissionais combinamos a retirada pelo WhatsApp em Curitiba e região metropolitana, com data e valor de deslocamento informados antes."
	},
	{
		q: "Por que vocês pedem foto e vídeo antes do atendimento?",
		a: "A triagem por mídia é obrigatória em todos os chamados porque mostra o modelo, o estado real do equipamento e o comportamento do defeito. Com isso conseguimos prever peças, evitar deslocamento desnecessário e dar um prazo realista já no primeiro contato."
	},
	{
		q: "O conserto de equipamento de som tem garantia?",
		a: "Sim. Todo serviço aprovado é entregue com garantia escrita sobre a mão de obra e as peças aplicadas, com o prazo informado no orçamento. A garantia cobre o defeito reparado e não se estende a novos danos por queda, líquidos, instalação inadequada ou picos de energia posteriores."
	},
	{
		q: "Vocês atendem equipamento de som profissional de igrejas, bares e DJs?",
		a: "Atendemos. Mesas de som, módulos de potência, caixas ativas de PA, monitores e periféricos de palco passam pelo mesmo processo de teste sob carga e burn-in antes da devolução, justamente porque são equipamentos usados em jornadas longas de operação."
	}
];
var ConsertoSomAudio = () => {
	const credit = getImageCredit("assistencia-tecnica.jpg");
	const schemas = [
		{
			"@context": "https://schema.org",
			"@type": "Service",
			name: "Conserto de equipamentos de som e áudio",
			serviceType: "Assistência técnica em áudio",
			url: URL,
			description: "Conserto de micro system, rádio, caixa de som, amplificador e fontes de scooter em Curitiba e região. Mão de obra a partir de R$ 99,99.",
			provider: {
				"@type": "LocalBusiness",
				name: "Mestre dos Serviços",
				url: SITE
			},
			areaServed: [
				"Curitiba",
				"São José dos Pinhais",
				"Pinhais",
				"Colombo",
				"Araucária",
				"Campo Largo"
			].map((n) => ({
				"@type": "City",
				name: n
			})),
			offers: {
				"@type": "Offer",
				priceCurrency: "BRL",
				price: "99.99",
				availability: "https://schema.org/InStock",
				url: URL
			}
		},
		{
			"@context": "https://schema.org",
			"@type": "ItemList",
			itemListElement: AUDIO_TOPICS.map((t, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: t.name,
				url: `${SITE}/${t.slug}`
			}))
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: HUB_FAQ.map((f) => ({
				"@type": "Question",
				name: f.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: f.a
				}
			}))
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: SITE
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Conserto de som e áudio",
				item: URL
			}]
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Som em Curitiba | Micro System, Caixa e Rádio" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Conserto de micro system, rádio, caixa de som, amplificador e fonte de scooter em Curitiba e região. Bancada com teste sob carga e mão de obra a partir de R$ 99,99."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: URL
				}),
				schemas.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(s)
				}, i))
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-2xl mb-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music4, { className: "h-8 w-8 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4",
									children: "Conserto de som e áudio em Curitiba e Região"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-lg mb-6",
									children: "Micro system, rádio, som automotivo, caixa de som Bluetooth ou de festa, amplificador, mesa de som e fontes de scooter e patinete elétrico. Qualquer tipo de equipamento de áudio, avaliado em bancada."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/70 text-sm mb-8",
									children: AUDIO_LABOR_LINE
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									defaultService: "Assistência Técnica (eletrodomésticos)",
									defaultCity: "Curitiba",
									equipmentType: "Áudio e som",
									placement: "hero",
									variant: "hero",
									size: "xl",
									showNotice: true,
									noticeClassName: "text-primary-foreground/70",
									priceHintClassName: "text-primary-foreground/80"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container grid gap-10 lg:grid-cols-2 items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 text-muted-foreground leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Boa parte dos equipamentos de som que chegam à bancada em Curitiba tem conserto viável: fonte queimada, capacitor seco, módulo amplificador em proteção, bateria de lítio viciada ou conector de carga rompido são defeitos com peça de reposição e custo bem abaixo do valor de um aparelho novo." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nosso processo é sempre o mesmo, do micro system de sala ao módulo de potência profissional: triagem por foto e vídeo no WhatsApp, diagnóstico com instrumentação, orçamento aprovado por escrito e teste sob carga antes da entrega. Assim você sabe o valor antes e o equipamento volta testado, não só ligado." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo, para clientes residenciais, comércios, igrejas, bares e produtoras de eventos." })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "rounded-2xl overflow-hidden border border-border/50 bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: assistencia_tecnica_default,
									alt: "Bancada de assistência técnica em Curitiba com reparo de equipamento de som",
									width: 1200,
									height: 800,
									loading: "lazy",
									decoding: "async",
									className: "w-full h-auto object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
									className: "p-3 text-xs text-muted-foreground",
									children: [
										"Foto real de atendimento — ",
										credit?.credit,
										" · ",
										credit?.license
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
								children: "Equipamentos de áudio que reparamos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 md:grid-cols-2",
								children: AUDIO_TOPICS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${t.slug}`,
									className: "rounded-2xl border border-border/50 bg-background p-5 hover:border-secondary transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-lg font-bold text-foreground mb-2",
											children: t.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mb-3",
											children: t.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1",
											children: t.symptoms.slice(0, 3).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "text-sm text-muted-foreground flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), s]
											}, s))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-3 inline-block text-sm font-semibold text-primary",
											children: "Ver detalhes do serviço →"
										})
									]
								}, t.slug))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service: "Assistência Técnica (eletrodomésticos)",
						city: "Curitiba"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq",
						className: "py-14 bg-background scroll-mt-20",
						"aria-labelledby": "faq-som",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "faq-som",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: "Perguntas frequentes sobre conserto de som"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: HUB_FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group rounded-xl border border-border/60 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer font-semibold text-foreground",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: f.a
									})]
								}, f.q))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-hero",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4",
									children: "Manda o vídeo do defeito e receba o orçamento"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 mb-8 max-w-xl mx-auto",
									children: "Fotos e vídeo são obrigatórios na triagem: é assim que conseguimos prever peças, prazo e valor antes de você deslocar o equipamento."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Assistência Técnica (eletrodomésticos)",
										defaultCity: "Curitiba",
										equipmentType: "Áudio e som",
										placement: "final",
										variant: "hero",
										size: "xl",
										noticeClassName: "text-primary-foreground/70",
										priceHintClassName: "text-primary-foreground/80"
									})
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var SplitComponent = ConsertoSomAudio;
//#endregion
export { SplitComponent as component };
