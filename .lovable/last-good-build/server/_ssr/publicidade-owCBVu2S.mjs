import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Et as Megaphone, Ot as MapPin, P as ShieldCheck, Xn as ChartColumn, zt as LayoutPanelTop } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { n as MidiaKitDownloadButton, t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/publicidade-Cx0f9VMC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SEGMENTOS = [
	"Materiais de construção",
	"Distribuidor / atacado",
	"Imobiliária / administradora",
	"Condomínio",
	"Indústria / facilities",
	"Outro"
];
var TIPOS = [
	"Display responsivo",
	"Patrocínio de seção",
	"Presença por localidade",
	"Publieditorial no blog"
];
/**
* Formulário curto de solicitação de proposta de mídia. Não cria backend novo:
* monta a mensagem e abre o WhatsApp comercial já preenchido.
* GA4: evento `publicidade_lead` (respeita o Consent Mode v2 via trackClick).
*/
var PublicidadeLeadForm = () => {
	const [segmento, setSegmento] = (0, import_react.useState)(SEGMENTOS[0]);
	const [tipo, setTipo] = (0, import_react.useState)(TIPOS[0]);
	const [local, setLocal] = (0, import_react.useState)("");
	const [empresa, setEmpresa] = (0, import_react.useState)("");
	const submit = (e) => {
		e.preventDefault();
		trackClick({
			event: "publicidade_lead",
			surface: "publicidade_form",
			label: "solicitar_proposta",
			category: segmento,
			city: local
		});
		const msg = [
			"Olá! Quero solicitar uma proposta de mídia no portal Mestre dos Serviços.",
			`Empresa: ${empresa || "(não informado)"}`,
			`Segmento: ${segmento}`,
			`Cidade/bairro de interesse: ${local || "(não informado)"}`,
			`Tipo de anúncio: ${tipo}`
		].join("\n");
		window.open(`https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "mt-5 grid gap-4 rounded-lg border border-border bg-card p-5 md:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "pub-empresa",
						children: "Empresa"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "pub-empresa",
						value: empresa,
						onChange: (e) => setEmpresa(e.target.value),
						placeholder: "Ex.: Casa das Tintas Curitiba",
						maxLength: 80
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Nome fantasia ou razão social. Ex.: “Casa das Tintas Curitiba”."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "pub-segmento",
					children: "Segmento"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "pub-segmento",
					value: segmento,
					onChange: (e) => setSegmento(e.target.value),
					className: "mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
					children: SEGMENTOS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Escolha o setor mais próximo do seu negócio."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "pub-tipo",
					children: "Tipo de anúncio"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "pub-tipo",
					value: tipo,
					onChange: (e) => setTipo(e.target.value),
					className: "mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
					children: TIPOS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t }, t))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Detalhes de cada formato estão na seção acima."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "pub-local",
						children: "Cidade / bairro de interesse"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "pub-local",
						value: local,
						onChange: (e) => setLocal(e.target.value),
						placeholder: "Ex.: Curitiba - Batel",
						maxLength: 80
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Formato “Cidade - Bairro”. Ex.: “Curitiba - Batel” ou “São José dos Pinhais - Centro”."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					size: "lg",
					"data-cta-surface": "publicidade_form",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mr-2 h-4 w-4" }), " Solicitar proposta pelo WhatsApp"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted-foreground",
					children: "Nenhum dado é armazenado nesta etapa: a mensagem é montada e enviada pelo seu próprio WhatsApp."
				})]
			})
		]
	});
};
var CANONICAL = "https://www.mestredosservicos.com.br/publicidade";
var WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Tenho interesse em anunciar/patrocinar no portal Mestre dos Serviços. Pode me enviar o mídia kit?");
var formatos = [
	{
		icon: LayoutPanelTop,
		t: "Display responsivo (Google AdSense)",
		d: "Blocos responsivos posicionados após a primeira dobra e entre seções de conteúdo. Identificados como publicidade e servidos apenas após o consentimento do usuário (Consent Mode v2)."
	},
	{
		icon: Megaphone,
		t: "Patrocínio de seção",
		d: "Marca patrocinadora citada em uma seção específica (ex.: guias de manutenção preventiva), sempre com rótulo “Conteúdo patrocinado” e sem interferir na recomendação técnica."
	},
	{
		icon: MapPin,
		t: "Presença por localidade",
		d: "Exposição em páginas de cidade e bairro de Curitiba e Região Metropolitana, útil para fornecedores, distribuidores e prestadores complementares que atuam na mesma praça."
	},
	{
		icon: ChartColumn,
		t: "Conteúdo institucional",
		d: "Publieditorial no blog com marcação clara de publicidade, links marcados conforme diretrizes de mecanismos de busca e revisão editorial prévia."
	}
];
var posicoes = [
	"Topo de conteúdo (abaixo do H1, sem empurrar a primeira dobra em mobile)",
	"Meio de artigo, entre blocos de texto longos",
	"Barra lateral em páginas de serviço no desktop",
	"Rodapé de páginas de cidade e bairro"
];
var midiaKit = [
	{
		k: "Cobertura editorial",
		v: "Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara"
	},
	{
		k: "Páginas publicadas",
		v: "Mais de 1.200 rotas indexáveis entre serviços, cidades, bairros e conteúdo educativo"
	},
	{
		k: "Perfil do público",
		v: "Moradores, síndicos, administradoras, imobiliárias e responsáveis por facilities buscando serviço técnico"
	},
	{
		k: "Formatos aceitos",
		v: "Display responsivo, patrocínio de seção e publieditorial identificado"
	},
	{
		k: "O que não aceitamos",
		v: "Anúncios enganosos, conteúdo adulto, jogos de azar, empréstimo predatório e falsas promessas de garantia"
	}
];
var faqs = [
	{
		q: "Quais formatos estão disponíveis e como é a aprovação da peça?",
		a: "Display responsivo, patrocínio de seção, presença por localidade e publieditorial. Toda peça passa por revisão editorial antes de entrar no ar: verificamos rotulagem de publicidade, ausência de promessas irreais e adequação ao contexto técnico da página."
	},
	{
		q: "Qual é o prazo entre a aprovação e a veiculação?",
		a: "Após o aceite da proposta e o envio da arte ou do briefing, a publicação ocorre na próxima janela de deploy do portal. Datas e posicionamentos são confirmados por escrito no WhatsApp comercial antes da veiculação."
	},
	{
		q: "Posso escolher territórios específicos?",
		a: "Sim. É possível concentrar a exposição em páginas de uma cidade ou conjunto de bairros de Curitiba e Região Metropolitana, conforme a disponibilidade do quadro abaixo."
	},
	{
		q: "Vocês divulgam números de tráfego auditados?",
		a: "Compartilhamos os relatórios da conta de analytics diretamente com o anunciante interessado, mediante contato comercial. Não publicamos estimativas não verificadas nesta página."
	},
	{
		q: "A publicidade é separada do conteúdo editorial?",
		a: "Sim. Todo espaço pago é rotulado como publicidade ou conteúdo patrocinado e não altera as recomendações técnicas das páginas de serviço."
	},
	{
		q: "Como os anúncios respeitam a privacidade do usuário?",
		a: "Os scripts de anúncio só carregam após o consentimento no banner de cookies, seguindo Consent Mode v2. O usuário pode recusar ou revisar a escolha a qualquer momento pela Política de Cookies e Anúncios."
	},
	{
		q: "Como contrato um espaço?",
		a: "Fale pelo WhatsApp ou pela página de Contato informando formato desejado, período e região de interesse. Retornamos com disponibilidade e condições."
	}
];
var disponibilidade = [
	{
		local: "Curitiba",
		formatos: "Display, patrocínio de seção, publieditorial",
		status: "Consultar disponibilidade"
	},
	{
		local: "São José dos Pinhais",
		formatos: "Display, presença por localidade",
		status: "Consultar disponibilidade"
	},
	{
		local: "Pinhais / Colombo",
		formatos: "Display, presença por localidade",
		status: "Consultar disponibilidade"
	},
	{
		local: "Araucária / Campo Largo",
		formatos: "Display, presença por localidade",
		status: "Consultar disponibilidade"
	},
	{
		local: "Piraquara",
		formatos: "Display",
		status: "Consultar disponibilidade"
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": `${CANONICAL}#webpage`,
			url: CANONICAL,
			name: "Publicidade e patrocínio | Mestre dos Serviços",
			description: "Formatos de anúncio, posições recomendadas, áreas de cobertura e regras editoriais para anunciar no portal Mestre dos Serviços.",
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
				name: "Publicidade e patrocínio",
				item: CANONICAL
			}]
		},
		{
			"@type": "FAQPage",
			mainEntity: faqs.map((f) => ({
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
var Publicidade = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Publicidade e patrocínio | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Anuncie no portal Mestre dos Serviços: formatos de anúncio, posições recomendadas, cobertura em Curitiba e RMC, regras editoriais e contato comercial."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: CANONICAL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Publicidade e patrocínio | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: CANONICAL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image",
			content: "https://www.mestredosservicos.com.br/og-image.jpg"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image:width",
			content: "1200"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image:height",
			content: "630"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:image",
			content: "https://www.mestredosservicos.com.br/og-image.jpg"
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
					className: "container mx-auto max-w-4xl px-4 py-10 md:py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Comercial"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-bold leading-tight text-foreground md:text-4xl",
							children: "Publicidade e patrocínio no Mestre dos Serviços"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground md:text-base",
							children: "Portal técnico de assistência e manutenção com cobertura editorial em Curitiba e Região Metropolitana. Aqui estão os formatos disponíveis, as posições recomendadas e as regras que mantêm a publicidade separada do conteúdo editorial."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: WA,
										target: "_blank",
										rel: "noopener noreferrer",
										"data-wa-cta": "publicidade",
										"data-cta-surface": "publicidade_hero",
										"data-cta-placement": "hero",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mr-2 h-4 w-4" }), " Falar com o comercial"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:contato@mestredosservicos.com.br?subject=Proposta%20de%20m%C3%ADdia",
										"data-cta-surface": "publicidade_hero",
										"data-cta-placement": "hero",
										onClick: () => trackClick({
											event: "email_click",
											category: "conversion",
											surface: "publicidade_hero",
											label: "email_comercial",
											placement: "hero"
										}),
										children: "Enviar e-mail comercial"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/contato",
										children: "Enviar proposta pelo formulário"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidiaKitDownloadButton, {
									surface: "publicidade_hero",
									className: "border-border"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container mx-auto max-w-4xl px-4 py-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold text-foreground md:text-2xl",
					children: "Formatos disponíveis"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 grid gap-4 md:grid-cols-2",
					children: formatos.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-lg border border-border bg-card p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, {
								className: "h-5 w-5 text-primary",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-base font-semibold text-card-foreground",
								children: f.t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: f.d
							})
						]
					}, f.t))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-y border-border bg-muted/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto max-w-4xl px-4 py-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-foreground md:text-2xl",
							children: "Posições recomendadas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2 text-sm text-muted-foreground",
							children: posicoes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p })]
							}, p))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs text-muted-foreground",
							children: "Em telas de 360 a 430 px mantemos o primeiro CTA de atendimento acima da dobra: nenhum bloco publicitário é posicionado antes dele."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container mx-auto max-w-4xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-foreground md:text-2xl",
						children: "Mídia kit resumido"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-5 divide-y divide-border rounded-lg border border-border bg-card",
						children: midiaKit.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1 p-4 md:grid-cols-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm font-semibold text-card-foreground",
								children: row.k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-sm text-muted-foreground md:col-span-2",
								children: row.v
							})]
						}, row.k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 flex items-start gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							className: "mt-0.5 h-4 w-4 shrink-0 text-primary",
							"aria-hidden": "true"
						}), "Métricas detalhadas de audiência são enviadas sob solicitação, extraídas diretamente da conta de analytics do portal. Não divulgamos estimativas sem comprovação."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidiaKitDownloadButton, {
							surface: "publicidade_midiakit",
							className: "border-border"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border bg-muted/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto max-w-4xl px-4 py-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-foreground md:text-2xl",
							children: "Disponibilidade por cidade e bairro"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 overflow-x-auto rounded-lg border border-border bg-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
										className: "sr-only",
										children: "Formatos disponíveis por localidade"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "px-4 py-3",
												children: "Localidade"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "px-4 py-3",
												children: "Formatos"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "px-4 py-3",
												children: "Status"
											})
										] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-border",
										children: disponibilidade.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "row",
												className: "px-4 py-3 font-semibold text-card-foreground",
												children: d.local
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3 text-muted-foreground",
												children: d.formatos
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3 text-muted-foreground",
												children: d.status
											})
										] }, d.local))
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: [
								"Como confirmar datas e posicionamentos: envie o período desejado e a localidade pelo formulário abaixo ou pelo WhatsApp comercial. Respondemos com as posições livres na janela solicitada e a confirmação por escrito antes da veiculação. Consulte também as",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/areas-atendidas",
									className: "underline font-semibold",
									children: "áreas atendidas"
								}),
								"."
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container mx-auto max-w-4xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-foreground md:text-2xl",
						children: "Solicitar proposta de mídia"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Informe segmento, região e formato desejado — retornamos com disponibilidade e condições."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicidadeLeadForm, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border bg-muted/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto max-w-4xl px-4 py-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-foreground md:text-2xl",
							children: "Perguntas frequentes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 space-y-4",
							children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border bg-card p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-semibold text-card-foreground",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: f.a
								})]
							}, f.q))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-sm text-muted-foreground",
							children: [
								"Regras completas em",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-de-cookies-e-anuncios",
									className: "underline font-semibold",
									children: "Política de Cookies e Anúncios"
								}),
								",",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-de-privacidade",
									className: "underline font-semibold",
									children: "Política de Privacidade"
								}),
								" ",
								"e",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-de-uso",
									className: "underline font-semibold",
									children: "Termos de Uso"
								}),
								"."
							]
						})
					]
				})
			})
		]
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
] });
var SplitComponent = Publicidade;
//#endregion
export { SplitComponent as component };
