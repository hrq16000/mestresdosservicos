import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Ot as MapPin, P as ShieldCheck, ar as Building2, f as Users, mn as FileText } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sobre-CP9nVprq.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/sobre";
var WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Vim pela página Sobre e quero falar com a equipe.");
var blocos = [
	{
		icon: Building2,
		t: "Quem somos",
		d: "Mestre dos Serviços é uma operação de assistência técnica e manutenção predial sediada em Curitiba (PR), atuando na capital e na Região Metropolitana: São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Atendemos clientes residenciais e contratos B2B (condomínios, imobiliárias e facilities)."
	},
	{
		icon: Users,
		t: "Quem escreve e revisa o conteúdo",
		d: "Os conteúdos técnicos do site são escritos pela equipe operacional (técnicos de eletrônica, elétrica, hidráulica e TI que executam os atendimentos) e revisados pela coordenação antes da publicação. Fotos de bancada e de obra são registros dos próprios atendimentos, sem imagens geradas por inteligência artificial."
	},
	{
		icon: ShieldCheck,
		t: "Como trabalhamos",
		d: "Todo chamado exige fotos ou vídeos do equipamento/ambiente para triagem. O orçamento é apresentado antes da execução, com valor inicial, tempo estimado, o que está incluso e o que não está. Serviços rápidos partem de R$ 99,99 por 30 minutos; pintura a partir de R$ 19,99/m²."
	},
	{
		icon: FileText,
		t: "Transparência editorial e comercial",
		d: "Não publicamos avaliações fictícias: depoimentos só entram no ar com autorização expressa do cliente. Conteúdos patrocinados ou espaços publicitários, quando existirem, são identificados como publicidade e ficam separados do conteúdo editorial."
	}
];
var faqs = [
	{
		q: "Onde vocês atendem presencialmente?",
		a: "Curitiba e Região Metropolitana: São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Em outras cidades encaminhamos para parceiro local credenciado, informando isso antes do agendamento."
	},
	{
		q: "Como falo com a empresa?",
		a: "O canal principal é o WhatsApp, das 8h às 20h. Também é possível usar o formulário da página de Contato. Respondemos solicitações de dados pessoais (LGPD) em até 15 dias."
	},
	{
		q: "O conteúdo do site é publicidade?",
		a: "O conteúdo técnico é editorial e produzido pela nossa equipe. Quando houver publicidade de terceiros ou conteúdo patrocinado, ele é identificado como tal na própria página, conforme nossa Política de Cookies e Anúncios."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "AboutPage",
			"@id": `${CANONICAL}#aboutpage`,
			url: CANONICAL,
			name: "Sobre a Mestre dos Serviços",
			description: "Quem somos, onde atuamos, quem produz o conteúdo do site e como garantimos transparência editorial e comercial.",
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
				name: "Sobre nós",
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
var Sobre = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Sobre nós | Mestre dos Serviços — Curitiba e Região" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Conheça a Mestre dos Serviços: equipe técnica de Curitiba e Região Metropolitana, área de atuação, padrão editorial do conteúdo e regras de transparência comercial."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Sobre nós | Mestre dos Serviços"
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
							children: "Sobre a Mestre dos Serviços"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Assistência técnica e manutenção predial em Curitiba e Região Metropolitana — com equipe própria, orçamento apresentado antes da execução e conteúdo técnico escrito por quem executa o serviço."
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
							className: "flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold",
								children: "Identificação e contato"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5 text-sm text-muted-foreground space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Nome:"
								}), " Mestre dos Serviços"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Base de operação:"
								}), " Curitiba — Paraná — Brasil"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Atendimento:"
								}), " WhatsApp — todos os dias, 8h às 20h"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: "Canais:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/contato",
										className: "underline",
										children: "Página de contato"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-de-privacidade",
										className: "underline",
										children: "Privacidade e LGPD"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-de-cookies-e-anuncios",
										className: "underline",
										children: "Cookies e anúncios"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-de-uso",
										className: "underline",
										children: "Termos de Uso"
									})
								] })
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "whatsapp",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: WA,
										target: "_blank",
										rel: "noopener",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar com a equipe no WhatsApp"]
									})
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
})] });
var SplitComponent = Sobre;
//#endregion
export { SplitComponent as component };
