import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Cn as ExternalLink, Et as Megaphone, M as SlidersHorizontal, Pn as Cookie } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/politica-de-cookies-e-anuncios-D5i15HV0.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/politica-de-cookies-e-anuncios";
var blocos = [
	{
		icon: Cookie,
		t: "Cookies que usamos",
		d: "Cookies essenciais (funcionamento do site, preferência de cidade/bairro e sessão do funil de atendimento) e cookies de medição de audiência first-party, usados para contar visitas, aberturas de triagem e cliques no WhatsApp. Os não essenciais só são ativados após aceite no banner de consentimento."
	},
	{
		icon: Megaphone,
		t: "Anúncios de terceiros",
		d: "Este site pode exibir anúncios veiculados por redes de terceiros, incluindo o Google. Fornecedores terceiros, como o Google, usam cookies para exibir anúncios com base em visitas anteriores do usuário a este e/ou a outros sites. O cookie DoubleClick DART permite ao Google e a seus parceiros veicular anúncios a partir dessas visitas."
	},
	{
		icon: SlidersHorizontal,
		t: "Como recusar ou personalizar",
		d: "Você pode desativar a personalização de anúncios do Google nas Configurações de anúncios, gerenciar fornecedores terceiros em www.aboutads.info/choices e bloquear ou apagar cookies diretamente nas configurações do seu navegador. Recusar cookies não essenciais não impede o uso do site nem o atendimento pelo WhatsApp."
	},
	{
		icon: ExternalLink,
		t: "Separação entre conteúdo e publicidade",
		d: "Espaços publicitários, quando existirem, são identificados como publicidade e ficam visualmente separados do conteúdo editorial e dos botões de atendimento. Nunca posicionamos anúncios de forma a induzir clique acidental sobre CTAs de serviço."
	}
];
var faqs = [
	{
		q: "Vocês usam dados do meu atendimento para publicidade?",
		a: "Não. Dados de chamado (nome, telefone, endereço, fotos e descrição do defeito) são usados apenas para orçar, agendar, executar e comprovar garantia. Não vendemos dados e não fazemos perfilamento publicitário com informações de atendimento."
	},
	{
		q: "Como desativo anúncios personalizados?",
		a: "Acesse as Configurações de anúncios do Google (google.com/settings/ads) e desative a personalização, ou use www.aboutads.info/choices para gerenciar fornecedores terceiros. Você continuará vendo anúncios, porém sem personalização baseada em navegação."
	},
	{
		q: "Como revogo o consentimento de cookies neste site?",
		a: "Limpe os cookies do site nas configurações do navegador: o banner de consentimento voltará a aparecer na próxima visita e você poderá escolher novamente aceitar ou recusar os cookies não essenciais."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": `${CANONICAL}#webpage`,
			url: CANONICAL,
			name: "Política de Cookies e Anúncios",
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
				name: "Política de Cookies e Anúncios",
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
var PoliticaCookiesAnuncios = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Política de Cookies e Anúncios | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Quais cookies usamos, como funcionam os anúncios de terceiros (incluindo Google e cookie DART) e como recusar ou personalizar a publicidade exibida neste site."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Política de Cookies e Anúncios | Mestre dos Serviços"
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
							children: "Política de Cookies e Anúncios"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Transparência sobre cookies, medição de audiência e publicidade de terceiros exibida neste site."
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground text-center mt-8",
								children: [
									"Veja também:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-de-privacidade",
										className: "underline",
										children: "Política de Privacidade e LGPD"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-de-uso",
										className: "underline",
										children: "Termos de Uso"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/sobre",
										className: "underline",
										children: "Sobre nós"
									})
								]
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
var SplitComponent = PoliticaCookiesAnuncios;
//#endregion
export { SplitComponent as component };
