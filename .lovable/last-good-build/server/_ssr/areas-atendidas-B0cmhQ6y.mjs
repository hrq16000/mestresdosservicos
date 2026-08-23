import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-Dd0Cbi-g.mjs";
import { A as trackWhatsApp, S as trackQuizOpen } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ot as MapPin } from "../_libs/lucide-react.mjs";
import { r as Header, u as locations } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as InternalLinkHub } from "./InternalLinkHub-CuaExtEz.mjs";
import { t as ServiceAreaMapCuritiba } from "./ServiceAreaMapCuritiba-Y_ouhD_i.mjs";
import { n as bairroInternalPath, r as slugifyBairro } from "./areaLinks-BbZVH1Ir.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/areas-atendidas-B0cmhQ6y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Diretório acessível de bairros atendidos.
*
* - Quando existe página indexável do bairro, o nome é um <a> real (via Link),
*   permitindo o rastreamento pelo Googlebot; ao lado fica um botão de triagem.
* - Quando não existe página, o bairro permanece apenas como botão de triagem
*   (sem link quebrado e sem URL fora do sitemap).
*/
var BairroQuizChips = ({ city, neighborhoods, citySlug, surface = "areas_atendidas_bairro" }) => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [bairro, setBairro] = (0, import_react.useState)("");
	const abrir = (b) => {
		setBairro(b);
		trackWhatsApp({
			surface,
			label: `${b} — ${city}`,
			city,
			neighborhood: b,
			placement: "mid"
		});
		trackQuizOpen({
			surface,
			label: `${b} — ${city}`,
			city,
			neighborhood: b,
			placement: "mid"
		});
		setOpen(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 flex flex-wrap gap-2",
		"aria-label": `Bairros atendidos em ${city}`,
		children: neighborhoods.map((b) => {
			const href = bairroInternalPath(citySlug, b);
			const key = `${citySlug}-${slugifyBairro(b)}`;
			if (!href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"data-testid": "bairro-quiz-chip",
				onClick: () => abrir(b),
				"aria-label": `Pedir atendimento em ${b}, ${city} pelo WhatsApp`,
				className: "inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-card-foreground transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
					className: "h-3 w-3 text-primary",
					"aria-hidden": "true"
				}), b]
			}) }, key);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "inline-flex overflow-hidden rounded-full border border-border bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
					to: href,
					"data-testid": "bairro-page-link",
					className: "inline-flex items-center gap-1 px-3 py-1.5 text-xs text-card-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
						className: "h-3 w-3 text-primary",
						"aria-hidden": "true"
					}), b]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "bairro-quiz-chip",
					onClick: () => abrir(b),
					"aria-label": `Pedir atendimento em ${b}, ${city} pelo WhatsApp`,
					className: "inline-flex items-center border-l border-border px-2 text-xs text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
						className: "h-3 w-3",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "sr-only",
						children: [
							"Pedir atendimento em ",
							b,
							", ",
							city,
							" pelo WhatsApp"
						]
					})]
				})]
			}, key);
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
		open,
		onOpenChange: setOpen,
		defaultCity: city,
		defaultNeighborhood: bairro
	})] });
};
var CANONICAL = "https://www.mestredosservicos.com.br/areas-atendidas";
var CIDADES = [
	"curitiba",
	"sao-jose-dos-pinhais",
	"pinhais",
	"colombo",
	"araucaria",
	"campo-largo",
	"piraquara"
];
var slugify = (v) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
var cidades = CIDADES.map((key) => {
	const l = locations[key];
	if (!l) return l;
	const seen = /* @__PURE__ */ new Set();
	const neighborhoods = l.neighborhoods.filter((b) => {
		const s = slugify(b);
		if (seen.has(s)) return false;
		seen.add(s);
		return true;
	});
	return {
		...l,
		neighborhoods
	};
}).filter(Boolean);
var MAP_SRC = "https://www.openstreetmap.org/export/embed.html?bbox=-49.55%2C-25.68%2C-48.95%2C-25.20&layer=mapnik&marker=-25.4284%2C-49.2733";
/** Estimativa operacional média de deslocamento por cidade (não é promessa contratual). */
var ETA_POR_CIDADE = {
	curitiba: "25 a 60 min",
	"sao-jose-dos-pinhais": "45 a 80 min",
	pinhais: "40 a 70 min",
	colombo: "45 a 80 min",
	araucaria: "50 a 90 min",
	"campo-largo": "60 a 100 min",
	piraquara: "60 a 100 min"
};
var FAQS = [
	{
		q: "Quais cidades e bairros vocês atendem em Curitiba e região?",
		a: "Atendemos Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. A lista de bairros por cidade está nesta página. Regiões limítrofes costumam ser atendidas mediante confirmação prévia."
	},
	{
		q: "Meu bairro não aparece na lista. Vocês atendem mesmo assim?",
		a: "Em muitos casos sim. Envie o bairro e o CEP pelo WhatsApp que confirmamos a cobertura e a janela de atendimento disponível antes de qualquer deslocamento."
	},
	{
		q: "Em quanto tempo consigo atendimento no meu bairro?",
		a: "O prazo depende da agenda do dia, do tipo de serviço e da distância. Após a triagem com fotos ou vídeos pelo WhatsApp, informamos a janela de atendimento possível antes de fechar o orçamento."
	},
	{
		q: "Como confirmo que o atendimento no meu endereço está garantido?",
		a: "A confirmação é feita pelo WhatsApp: enviamos por escrito o endereço, a janela de atendimento, o escopo do serviço e o valor de referência. Só há deslocamento após esse aceite."
	},
	{
		q: "Preciso enviar fotos ou vídeos antes do atendimento?",
		a: "Sim. A triagem com mídia é obrigatória em todos os pedidos. Ela evita visita desnecessária, reduz o tempo de diagnóstico e deixa o orçamento mais preciso."
	},
	{
		q: "O deslocamento até bairros mais distantes tem custo adicional?",
		a: "Pode haver custo adicional conforme a distância e o horário. Qualquer acréscimo é informado por escrito no WhatsApp antes do agendamento — nunca depois do serviço."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": `${CANONICAL}#webpage`,
			url: CANONICAL,
			name: "Áreas atendidas | Mestre dos Serviços",
			description: "Mapa e lista completa de cidades e bairros atendidos pela Mestre dos Serviços em Curitiba e Região Metropolitana.",
			publisher: { "@id": "https://www.mestredosservicos.com.br/#organization" }
		},
		{
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br/"
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Áreas atendidas",
				item: CANONICAL
			}]
		},
		{
			"@type": "ItemList",
			name: "Cidades atendidas",
			itemListElement: cidades.map((c, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: c.name,
				item: `https://www.mestredosservicos.com.br/${c.slug}`
			}))
		},
		{
			"@type": "ItemList",
			"@id": `${CANONICAL}#bairros`,
			name: "Bairros com página de atendimento",
			itemListElement: cidades.flatMap((c) => c.neighborhoods.map((b) => {
				const p = bairroInternalPath(c.slug, b);
				return p ? {
					name: `${b}, ${c.name}`,
					item: `https://www.mestredosservicos.com.br${p}`
				} : null;
			}).filter(Boolean)).map((entry, i) => ({
				"@type": "ListItem",
				position: i + 1,
				...entry
			}))
		},
		{
			"@type": "FAQPage",
			"@id": `${CANONICAL}#faq`,
			mainEntity: FAQS.map((f) => ({
				"@type": "Question",
				name: f.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: f.a
				}
			}))
		}
	]
};
var AreasAtendidas = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Áreas atendidas: cidades e bairros | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Veja no mapa e na lista completa todas as cidades e bairros atendidos em Curitiba e Região Metropolitana: elétrica, hidráulica, pintura, TI, CFTV e assistência técnica."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: CANONICAL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Áreas atendidas | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: CANONICAL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schema)
		})
	] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-b border-border bg-muted/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto max-w-5xl px-4 py-10 md:py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, {
							className: "mb-4",
							items: [{
								name: "Início",
								href: "/"
							}, { name: "Áreas atendidas" }]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Cobertura"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-bold leading-tight text-foreground md:text-4xl",
							children: "Áreas atendidas em Curitiba e Região Metropolitana"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-3xl text-sm text-muted-foreground md:text-base",
							children: "Equipe própria com deslocamento diário por Curitiba e cidades vizinhas. Confira abaixo o mapa da área de atuação e a lista de bairros por cidade — se o seu bairro não aparecer, fale conosco: em muitos casos atendemos regiões limítrofes no mesmo dia."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								surface: "areas_atendidas_hero",
								placement: "hero",
								label: "Confirmar atendimento no meu bairro",
								showNotice: true
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container mx-auto max-w-5xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-foreground md:text-2xl",
						children: "Mapa da área de atuação"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: [
							"Se o mapa não carregar (conexão instável ou navegação sem JavaScript), a",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#cidades-e-bairros",
								className: "underline font-semibold",
								children: "lista completa de cidades e bairros"
							}),
							" ",
							"logo abaixo traz exatamente a mesma cobertura em texto."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 overflow-hidden rounded-lg border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Mapa da área atendida pela Mestre dos Serviços em Curitiba e Região Metropolitana",
							src: MAP_SRC,
							loading: "lazy",
							referrerPolicy: "no-referrer-when-downgrade",
							className: "h-[320px] w-full md:h-[420px]"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: "Mapa base: OpenStreetMap. Raio aproximado de atendimento a partir de Curitiba."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceAreaMapCuritiba, { className: "mt-8" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border bg-muted/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto max-w-5xl px-4 py-10",
					id: "cidades-e-bairros",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-foreground md:text-2xl",
							children: "Cidades e bairros atendidos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 space-y-8",
							children: cidades.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								id: c.slug,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "flex items-center gap-2 text-base font-semibold text-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
												className: "h-4 w-4 text-primary",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: `/${c.slug}`,
												className: "underline-offset-2 hover:underline",
												children: c.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-muted-foreground",
												children: [
													"(",
													c.neighborhoods.length,
													" bairros listados)"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center rounded-full bg-secondary/15 px-2 py-0.5 text-[11px] font-medium text-foreground/80",
												children: ["Deslocamento estimado: ", ETA_POR_CIDADE[c.slug] ?? "sob consulta"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs text-muted-foreground",
										children: "Clique no seu bairro para abrir a triagem com a localidade já preenchida."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BairroQuizChips, {
										city: c.name,
										citySlug: c.slug,
										neighborhoods: c.neighborhoods
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											surface: "areas_atendidas_cidade",
											placement: "mid",
											size: "sm",
											variant: "outline",
											defaultCity: c.name,
											label: `Confirmar atendimento em ${c.name}`
										})
									})
								]
							}, c.slug))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-8 text-sm text-muted-foreground",
							children: [
								"Veja também",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/cidades-atendidas",
									className: "underline font-semibold",
									children: "cidades atendidas"
								}),
								" ",
								"e",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/bairros-atendidos",
									className: "underline font-semibold",
									children: "bairros atendidos"
								}),
								"."
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto max-w-5xl px-4 py-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-foreground md:text-2xl",
							children: "Perguntas frequentes sobre cobertura e atendimento"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"Quer ver relatos de clientes atendidos em Curitiba e região antes de decidir? Confira a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/depoimentos",
									className: "underline font-semibold",
									children: "página de depoimentos verificados"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 divide-y divide-border rounded-lg border border-border bg-card",
							children: FAQS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer list-none text-sm font-semibold text-card-foreground md:text-base",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: f.a
								})]
							}, f.q))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								surface: "areas_atendidas_faq",
								placement: "final",
								label: "Confirmar cobertura no meu endereço",
								showNotice: true
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-8 border-t border-border/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-4xl text-sm text-muted-foreground",
					children: [
						"Procurando a página exata do seu bairro e serviço? Consulte o",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/diretorio-de-localidades",
							className: "underline font-medium text-foreground",
							children: "diretório completo de localidades"
						}),
						" ",
						"— índice cidade → bairro → serviço."
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InternalLinkHub, {
				title: "Links úteis para decidir mais rápido",
				exclude: ["/areas-atendidas"]
			})
		]
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
] });
var SplitComponent = AreasAtendidas;
//#endregion
export { SplitComponent as component };
