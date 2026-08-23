import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Et as Megaphone, P as ShieldCheck, U as Scale, mn as FileText, qt as Image } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/termos-de-uso-DeWv1Hlh.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/termos-de-uso";
var WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Tenho uma dúvida sobre os Termos de Uso do site.");
var blocos = [
	{
		icon: FileText,
		t: "Objeto e aceite",
		d: "Estes Termos regem o uso do site mestredosservicos.com.br, incluindo consulta de conteúdo, envio de solicitações de orçamento e acompanhamento de Ordem de Serviço. Ao navegar ou enviar uma solicitação, você declara ter lido e aceito estas condições."
	},
	{
		icon: Scale,
		t: "Conteúdo informativo e orçamento",
		d: "Textos, tabelas de preço e prazos publicados são estimativas informativas para orientar o consumidor. O valor final só é firmado após triagem com fotos/vídeos e confirmação por escrito no WhatsApp, conforme os Termos, Condições e Valores."
	},
	{
		icon: Image,
		t: "Propriedade intelectual e imagens",
		d: "Marca, textos, layout e fotografias são de titularidade do Mestre dos Serviços ou usados sob licença. As fotos exibidas nas páginas locais são registros reais de atendimento (sem geração por inteligência artificial) e trazem crédito e licença visíveis. É vedada a reprodução comercial sem autorização escrita."
	},
	{
		icon: Megaphone,
		t: "Publicidade e conteúdo patrocinado",
		d: "O site pode exibir espaços publicitários e conteúdo patrocinado. Todo bloco desse tipo é identificado com o rótulo “Publicidade” ou “Conteúdo patrocinado” e não interfere na avaliação técnica, no diagnóstico nem no valor cobrado pelo serviço."
	},
	{
		icon: ShieldCheck,
		t: "Uso permitido",
		d: "É proibido raspar o site em massa, burlar limites de requisição, enviar conteúdo ilícito ou de terceiros sem autorização, e usar os canais de contato para spam. Podemos suspender o atendimento em caso de abuso, fraude ou risco à segurança da equipe."
	},
	{
		icon: Scale,
		t: "Responsabilidade e foro",
		d: "Respondemos pelos serviços efetivamente contratados e executados, nos limites do Código de Defesa do Consumidor. Não respondemos por indisponibilidade momentânea do site, por conteúdo de sites de terceiros linkados nem por danos decorrentes de intervenção prévia de terceiros no equipamento. Foro: Comarca de Curitiba/PR."
	}
];
var faqs = [
	{
		q: "Os preços do site são fixos?",
		a: "Não. São referências a partir de valores mínimos. O preço fechado depende da triagem com fotos e vídeos e é confirmado por escrito antes da execução."
	},
	{
		q: "As fotos do site são reais ou geradas por IA?",
		a: "São fotos reais de atendimentos e de acervo licenciado. Não utilizamos imagens geradas por inteligência artificial nas páginas de cidade, bairro e serviço, e cada foto exibe crédito e licença."
	},
	{
		q: "O site exibe anúncios?",
		a: "Pode exibir espaços publicitários e conteúdo patrocinado, sempre com rótulo visível de “Publicidade”. Anúncios não influenciam diagnóstico técnico nem valores de serviço."
	},
	{
		q: "Como faço uma reclamação ou exerço meus direitos?",
		a: "Fale pelo WhatsApp informando o número da Ordem de Serviço. Pedidos relacionados a dados pessoais seguem o prazo e o procedimento da Política de Privacidade."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: "https://www.mestredosservicos.com.br/"
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Termos de Uso",
			item: CANONICAL
		}]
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
var TermosDeUso = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Termos de Uso | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Termos de Uso do site Mestre dos Serviços: aceite, orçamento, propriedade intelectual e licença das fotos, publicidade identificada, limites de responsabilidade e foro."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Termos de Uso | Mestre dos Serviços"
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
							children: "Termos de Uso"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Regras de uso do site, licenciamento das fotos publicadas, identificação de publicidade e limites de responsabilidade no atendimento em Curitiba e Região Metropolitana."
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-4",
							children: "Créditos e licenças de imagem"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Todas as fotografias exibidas nas páginas de serviço, cidade e bairro pertencem ao acervo próprio de atendimentos do Mestre dos Serviços, sob uso proprietário autorizado, ou são licenciadas livres de royalties. O crédito é exibido junto à imagem e replicado no marcador estruturado",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									children: " ImageObject"
								}),
								". Nenhuma imagem do portal é gerada por inteligência artificial. Solicitações de uso, correção de crédito ou remoção podem ser feitas pelo WhatsApp."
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
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar sobre os Termos de Uso"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-3",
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
											to: "/termos-orcamento-pre-aprovado",
											className: "underline",
											children: "Termos, Condições e Valores"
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
var SplitComponent = TermosDeUso;
//#endregion
export { SplitComponent as component };
