import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { A as trackWhatsApp, o as trackClick } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Nn as Copy, Yn as Check } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { n as CardContent, t as Card } from "./card-C1lk71_d.mjs";
import { t as InternalLinkHub } from "./InternalLinkHub-CuaExtEz.mjs";
import { n as WHATSAPP_NUMBER } from "./triagemMessage-BIMtbUni.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/modelos-whatsapp-CAp3CpGQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var TEMPLATES = [
	{
		id: "virus",
		title: "Vírus, lentidão e pop-ups",
		desc: "Remoção de malware e limpeza com verificação antes e depois.",
		message: "Olá! Preciso de ajuda com vírus/lentidão.\n• Equipamento (marca/modelo): \n• Sistema (Windows/macOS): \n• O que acontece (pop-ups, lentidão, travamentos): \n• Quando começou: \n• Tem arquivos importantes para preservar? (sim/não): \n• Bairro/cidade: \nEnvio fotos/vídeo da tela em seguida."
	},
	{
		id: "formatacao",
		title: "Formatação e reinstalação",
		desc: "Backup, formatação, drivers e configuração de programas.",
		message: "Olá! Quero formatar meu computador.\n• Equipamento (marca/modelo): \n• Sistema desejado: \n• Precisa de backup dos arquivos? (sim/não): \n• Tamanho aproximado dos dados: \n• Programas essenciais para reinstalar: \n• Bairro/cidade: \nEnvio fotos do equipamento em seguida."
	},
	{
		id: "ssd-memoria",
		title: "Upgrade de SSD e memória",
		desc: "Troca de disco, clonagem e ampliação de RAM com teste final.",
		message: "Olá! Quero fazer upgrade de SSD/memória.\n• Equipamento (marca/modelo): \n• Memória atual e desejada: \n• Disco atual (HD/SSD e capacidade): \n• Quer clonar o sistema atual? (sim/não): \n• Já tem as peças ou precisa de cotação?: \n• Bairro/cidade: \nEnvio fotos da etiqueta do equipamento em seguida."
	},
	{
		id: "wifi",
		title: "Wi-Fi e rede instável",
		desc: "Diagnóstico de sinal, cabeamento, roteador e pontos de acesso.",
		message: "Olá! Estou com problema de Wi-Fi/rede.\n• Tipo de imóvel (casa/apartamento/comercial) e área aproximada: \n• Operadora e plano: \n• Roteador (marca/modelo): \n• Sintoma (queda, lentidão, sem sinal em cômodos): \n• Quantos aparelhos conectados: \n• Bairro/cidade: \nEnvio fotos do roteador e do quadro de rede em seguida."
	},
	{
		id: "empresarial",
		title: "Suporte empresarial (B2B)",
		desc: "Atendimento para empresas, condomínios e facilities.",
		message: "Olá! Quero suporte técnico para empresa.\n• Empresa e CNPJ: \n• Responsável e cargo: \n• Endereço/unidade(s): \n• Escopo (manutenção preventiva, rede, backup, CFTV, corretiva): \n• Quantidade de equipamentos/pontos: \n• Precisa de contrato ou nota fiscal? (sim/não): \nEnvio fotos do ambiente em seguida."
	},
	{
		id: "urgencia",
		title: "Urgência / atendimento hoje",
		desc: "Quando o equipamento parou e o atendimento não pode esperar.",
		message: "Olá! Preciso de atendimento com urgência.\n• Equipamento e problema: \n• Desde quando parou: \n• Bairro/cidade e ponto de referência: \n• Melhor horário de hoje: \n• Há risco (cheiro de queimado, faísca, água)? (sim/não): \nEnvio fotos/vídeo agora para a triagem."
	}
];
var FAQ = [
	{
		q: "Por que preciso enviar fotos ou vídeo antes?",
		a: "A triagem com mídia evita visita desnecessária, acelera o diagnóstico e permite indicar a modalidade e a faixa de valor correta antes do agendamento."
	},
	{
		q: "Essas mensagens substituem o orçamento?",
		a: "Não. Elas organizam as informações iniciais. O valor final só é confirmado após diagnóstico e sempre com aprovação prévia sua."
	},
	{
		q: "Posso adaptar o texto?",
		a: "Sim. Copie, ajuste o que fizer sentido e envie. Quanto mais completo o preenchimento, mais rápida é a resposta."
	}
];
var ModelosWhatsApp = () => {
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const handleCopy = async (t) => {
		try {
			await navigator.clipboard.writeText(t.message);
			setCopiedId(t.id);
			window.setTimeout(() => setCopiedId((c) => c === t.id ? null : c), 2e3);
		} catch {
			setCopiedId(null);
		}
		trackClick({
			event: "whatsapp_template_copy",
			category: "engagement",
			label: t.id,
			service: t.id,
			placement: "mid"
		});
	};
	const handleSend = (t) => {
		trackWhatsApp({
			label: `template_${t.id}`,
			service: t.id,
			placement: "mid",
			surface: "modelos_whatsapp"
		});
		window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.message)}`, "_blank", "noopener,noreferrer");
	};
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [{
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: `${SITE}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Mensagens prontas para WhatsApp",
				item: `${SITE}/modelos-whatsapp`
			}]
		}, {
			"@type": "FAQPage",
			mainEntity: FAQ.map((f) => ({
				"@type": "Question",
				name: f.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: f.a
				}
			}))
		}]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Mensagens prontas para WhatsApp por serviço | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Modelos de mensagem para copiar e colar no WhatsApp: vírus, formatação, SSD e memória, Wi-Fi, suporte empresarial e urgência. Envie as informações certas e agilize a triagem."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: `${SITE}/modelos-whatsapp`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Mensagens prontas para WhatsApp | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Copie e cole a mensagem certa por serviço e receba um retorno mais rápido na triagem."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: `${SITE}/modelos-whatsapp`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(jsonLd)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "container py-10 md:py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, {
							className: "mb-4",
							items: [{
								name: "Início",
								href: "/"
							}, { name: "Mensagens prontas para WhatsApp" }]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-4xl font-bold mb-3",
								children: "Mensagens prontas para WhatsApp por serviço"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground",
								children: [
									"Copie o modelo do seu caso, preencha os campos e envie junto com fotos ou vídeo. Isso é o que permite fazer a triagem antes de agendar — veja o fluxo completo em",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/como-funciona",
										className: "underline",
										children: "como funciona o atendimento"
									}),
									"."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 md:grid-cols-2 mt-8",
							children: TEMPLATES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								id: t.id,
								className: "scroll-mt-24",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "p-5 flex flex-col h-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-bold",
											children: t.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mt-1",
											children: t.desc
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
											className: "mt-4 whitespace-pre-wrap rounded-md bg-muted/50 p-3 text-sm font-sans text-foreground/90",
											children: t.message
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex flex-wrap gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												className: "gap-2",
												onClick: () => handleCopy(t),
												children: [copiedId === t.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), copiedId === t.id ? "Copiado" : "Copiar mensagem"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												className: "gap-2",
												onClick: () => handleSend(t),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Abrir no WhatsApp"]
											})]
										})
									]
								})
							}, t.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl mt-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold mb-4",
								children: "Perguntas frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "space-y-4",
								children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border/60 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-semibold",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-sm text-muted-foreground mt-1",
										children: f.a
									})]
								}, f.q))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InternalLinkHub, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/modelos-whatsapp" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = ModelosWhatsApp;
//#endregion
export { SplitComponent as component };
