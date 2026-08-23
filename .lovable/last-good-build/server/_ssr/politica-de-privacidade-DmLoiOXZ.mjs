import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, N as Shield, Nt as Lock, g as UserCheck, jn as Database } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/politica-de-privacidade-CzsI3iXm.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/politica-de-privacidade";
var WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Quero exercer um direito de titular (LGPD) sobre meus dados.");
var blocos = [
	{
		icon: Database,
		t: "Quais dados coletamos",
		d: "Nome de contato, telefone de WhatsApp, e-mail (quando informado), cidade/bairro e endereço de atendimento, descrição do defeito, fotos e vídeos do equipamento, além de dados técnicos de navegação (IP, dispositivo, rota acessada) para segurança e prevenção a fraude."
	},
	{
		icon: Shield,
		t: "Para que usamos",
		d: "Elaborar orçamento, agendar e executar o serviço, comprovar garantia, emitir Ordem de Serviço e comunicar você pelo WhatsApp. Também usamos dados agregados e anônimos para medir desempenho do site. Não vendemos dados e não fazemos perfilamento publicitário com dados de atendimento."
	},
	{
		icon: Lock,
		t: "Base legal e compartilhamento",
		d: "Tratamos dados com base em execução de contrato (art. 7º, V da LGPD), cumprimento de obrigação legal e consentimento para fotos/vídeos e publicação de avaliações. Compartilhamos apenas com o técnico designado ao seu chamado e com provedores de infraestrutura (hospedagem, banco de dados e mensageria) sob dever de confidencialidade."
	},
	{
		icon: Clock,
		t: "Retenção",
		d: "Dados de atendimento e Ordens de Serviço ficam retidos por 5 anos (prazo do Código de Defesa do Consumidor). Fotos e vídeos ficam em armazenamento restrito por 12 meses após a conclusão, salvo se necessários a garantia em aberto ou disputa. Registros de aceite de termos são mantidos pelo prazo legal como prova."
	}
];
var direitos = [
	"Confirmar a existência de tratamento e acessar seus dados",
	"Corrigir dados incompletos, inexatos ou desatualizados",
	"Solicitar anonimização, bloqueio ou eliminação de dados desnecessários",
	"Solicitar a exclusão de fotos, vídeos e demais arquivos anexados",
	"Revogar o consentimento de publicação de avaliação a qualquer momento",
	"Obter informação sobre com quem compartilhamos seus dados"
];
var faqs = [
	{
		q: "Como solicito a exclusão dos meus dados e arquivos?",
		a: "Envie a solicitação pelo WhatsApp informando o número da Ordem de Serviço. Confirmamos o atendimento em até 15 dias, com registro do que foi excluído e do que deve ser retido por obrigação legal."
	},
	{
		q: "As fotos e vídeos que eu enviar podem ser publicados?",
		a: "Não. Fotos e vídeos do atendimento são usados apenas para diagnóstico, execução e comprovação de garantia. Publicamos apenas depoimentos e imagens com autorização expressa marcada por você na página de avaliação."
	},
	{
		q: "Por que o envio de fotos e vídeos é obrigatório?",
		a: "É requisito operacional universal: sem as mídias não conseguimos triar o defeito, estimar tempo e valor nem registrar o estado do equipamento na chegada. Isso protege você e o técnico."
	},
	{
		q: "Vocês usam cookies?",
		a: "Usamos cookies essenciais de funcionamento e cookies de medição de audiência, aceitos pelo banner de consentimento. Também podemos exibir anúncios de terceiros (incluindo Google), que usam cookies próprios — os detalhes e as formas de recusa estão na Política de Cookies e Anúncios. Você pode recusar os não essenciais sem perder acesso ao site."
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
			name: "Política de Privacidade e LGPD",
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
var PoliticaPrivacidade = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Política de Privacidade e LGPD | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Como coletamos, usamos, armazenamos e excluímos seus dados e arquivos: bases legais, prazos de retenção e como exercer seus direitos de titular pela LGPD."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Política de Privacidade e LGPD | Mestre dos Serviços"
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
							children: "Política de Privacidade e LGPD"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Coleta, uso, compartilhamento, retenção e exclusão dos seus dados e arquivos — e como exercer seus direitos de titular a qualquer momento."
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold",
									children: "Seus direitos como titular"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid md:grid-cols-2 gap-2 text-sm text-muted-foreground",
								children: direitos.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-lg border bg-card p-3",
									children: d
								}, d))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-900 dark:text-amber-100",
								children: "Pedidos de exclusão são atendidos em até 15 dias. Documentos fiscais e registros de aceite de termos podem ser mantidos pelo prazo legal mesmo após a exclusão dos arquivos de mídia — nesse caso informamos exatamente o que permanece retido e por quê."
							})
						]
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
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Solicitar exclusão ou acesso aos dados"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-3",
									children: [
										"Veja também:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-orcamento-pre-aprovado",
											className: "underline",
											children: "Termos, Condições e Valores"
										}),
										" · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/politica-pecas-do-cliente",
											className: "underline",
											children: "Política de peças do cliente"
										}),
										" · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/politica-de-cookies-e-anuncios",
											className: "underline",
											children: "Cookies e Anúncios"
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
var SplitComponent = PoliticaPrivacidade;
//#endregion
export { SplitComponent as component };
