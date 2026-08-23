import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { A as trackWhatsApp, o as trackClick, v as trackPhone } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, ot as Phone, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as isHojeAvailableBrasilia } from "./urgencyWindow-kRi43TdX.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as ServiceAreaMapCuritiba } from "./ServiceAreaMapCuritiba-Y_ouhD_i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ajuda-urgente-CDA4k8BQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/ajuda-urgente`;
var PHONE = "+5541997452053";
var PROBLEMAS = [
	{
		id: "sem-energia",
		label: "Sem energia / disjuntor caindo",
		servico: "Elétrica emergencial"
	},
	{
		id: "vazamento",
		label: "Vazamento de água",
		servico: "Hidráulica emergencial"
	},
	{
		id: "porta-travada",
		label: "Porta ou fechadura travada",
		servico: "Chaveiro / fechaduras"
	},
	{
		id: "equipamento-parado",
		label: "Computador ou equipamento parado",
		servico: "Informática urgente"
	},
	{
		id: "cftv-off",
		label: "Câmeras ou alarme fora do ar",
		servico: "CFTV emergencial"
	},
	{
		id: "outro",
		label: "Outro problema urgente",
		servico: "Atendimento urgente"
	}
];
var AjudaUrgente = () => {
	const [problema, setProblema] = (0, import_react.useState)("");
	const [local, setLocal] = (0, import_react.useState)("");
	const [disponivel, setDisponivel] = (0, import_react.useState)(() => isHojeAvailableBrasilia());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setDisponivel(isHojeAvailableBrasilia()), 6e4);
		return () => window.clearInterval(id);
	}, []);
	const selecionado = PROBLEMAS.find((p) => p.id === problema);
	const pronto = Boolean(selecionado && local.trim().length >= 3);
	const waHref = (0, import_react.useMemo)(() => {
		const linhas = [
			"Preciso de atendimento urgente.",
			selecionado ? `Problema: ${selecionado.label}` : null,
			local.trim() ? `Local: ${local.trim()}` : null,
			disponivel ? "Consigo enviar fotos e vídeos agora para triagem." : "Estou fora da janela de emergência do mesmo dia — pode me retornar no próximo horário disponível."
		].filter(Boolean);
		return `https://wa.me/5541997452053?text=${encodeURIComponent(linhas.join("\n"))}`;
	}, [
		selecionado,
		local,
		disponivel
	]);
	const faq = [
		{
			q: "O atendimento de emergência no mesmo dia funciona a qualquer hora?",
			a: "A janela de emergência para o mesmo dia vai das 06h às 16h (horário de Brasília). Fora dessa faixa, o pedido entra na fila do próximo horário disponível e é confirmado por WhatsApp."
		},
		{
			q: "Preciso mandar fotos mesmo em urgência?",
			a: "Sim. Fotos e vídeos do cenário são obrigatórios: eles reduzem o tempo de diagnóstico, evitam visita perdida e permitem levar a peça certa na primeira ida."
		},
		{
			q: "Quanto tempo até o técnico chegar em Curitiba?",
			a: "Em horário comercial, o deslocamento médio é de 25 a 40 minutos no centro e pericentro, 40 a 60 minutos no anel intermediário e 60 a 90 minutos nas bordas e região metropolitana."
		}
	];
	const schema = {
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
				name: "Ajuda urgente agora",
				item: URL
			}]
		}, {
			"@type": "FAQPage",
			mainEntity: faq.map((f) => ({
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Ajuda Urgente Agora | Técnico de Emergência em Curitiba" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Precisa de técnico agora em Curitiba e região? Confirme a disponibilidade da janela de emergência, descreva o problema e fale direto no WhatsApp ou por telefone."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Ajuda urgente agora — técnico de emergência em Curitiba"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Confirme a disponibilidade imediata e seja direcionado ao WhatsApp ou telefone em segundos."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schema)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-primary/5 border-b border-border py-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container mx-auto px-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, { items: [{
									name: "Início",
									href: "/"
								}, { name: "Ajuda urgente agora" }] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-4xl font-bold mt-3 mb-3",
									children: "Ajuda urgente agora em Curitiba e região"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/85 max-w-[70ch]",
									children: "Três passos rápidos: confirme a disponibilidade, diga o que está acontecendo e vá direto para o WhatsApp ou para a ligação — sem formulário longo."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "status",
									className: `mt-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${disponivel ? "border-secondary/40 bg-secondary/10 text-secondary" : "border-border bg-muted text-foreground/80"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), disponivel ? "Janela de emergência aberta — atendimento no mesmo dia sujeito à agenda" : "Fora da janela de emergência (06h–16h) — pedido entra na fila do próximo horário"]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10",
						"aria-labelledby": "fluxo-urgente",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container mx-auto px-4 max-w-3xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "fluxo-urgente",
									className: "font-display text-2xl font-bold mb-4",
									children: "1. Qual é o problema?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2 sm:grid-cols-2 mb-8",
									children: PROBLEMAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": problema === p.id,
										onClick: () => {
											setProblema(p.id);
											trackClick({
												event: "urgent_flow_problem",
												category: "conversion",
												label: p.id,
												service: p.servico,
												surface: "ajuda_urgente"
											});
										},
										className: `rounded-xl border p-3 text-left text-sm transition-colors ${problema === p.id ? "border-secondary bg-secondary/10 text-foreground" : "border-border bg-card text-foreground/85 hover:border-secondary/50"}`,
										children: p.label
									}, p.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold mb-3",
									children: "2. Onde você está?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "local-urgente",
									className: "block text-sm text-foreground/80 mb-2",
									children: "Bairro e cidade (ex.: Portão, Curitiba)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "local-urgente",
									value: local,
									maxLength: 120,
									onChange: (e) => setLocal(e.target.value.slice(0, 120)),
									className: "w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground mb-8",
									placeholder: "Bairro, cidade",
									autoComplete: "address-level3"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold mb-3",
									children: "3. Fale agora"
								}),
								!pronto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-foreground/70 mb-3",
									role: "note",
									children: "Selecione o problema e informe bairro/cidade para liberar o contato direto com o contexto já preenchido."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: pronto,
										disabled: !pronto,
										size: "lg",
										variant: "secondary",
										className: "gap-2",
										children: pronto ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: waHref,
											target: "_blank",
											rel: "noopener noreferrer",
											onClick: () => trackWhatsApp({
												surface: "ajuda_urgente",
												placement: "final",
												label: "urgente_whatsapp",
												service: selecionado?.servico,
												city: local
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
												className: "h-5 w-5",
												"aria-hidden": "true"
											}), "Chamar no WhatsApp com o contexto"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
												className: "h-5 w-5",
												"aria-hidden": "true"
											}), "Chamar no WhatsApp com o contexto"]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "lg",
										variant: "outline",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `tel:${PHONE}`,
											"aria-label": "Ligar para WhatsApp",
											onClick: () => trackPhone({
												surface: "ajuda_urgente",
												placement: "final",
												label: "urgente_ligacao",
												service: selecionado?.servico,
												city: local
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
												className: "h-5 w-5",
												"aria-hidden": "true"
											}), "Ligar WhatsApp"]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 rounded-xl border border-border bg-card p-4 flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
										className: "h-5 w-5 text-secondary shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foreground/85",
										children: "Risco imediato de incêndio, choque, vazamento de gás ou alagamento estrutural: acione primeiro os serviços públicos de emergência (193 / 199) e desligue a chave geral antes de qualquer tentativa de reparo."
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceAreaMapCuritiba, { className: "bg-muted/30" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12",
						"aria-labelledby": "faq-urgente",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container mx-auto px-4 max-w-3xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "faq-urgente",
									className: "font-display text-2xl font-bold mb-5",
									children: "Perguntas frequentes sobre atendimento urgente"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "space-y-4",
									children: faq.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "font-semibold text-foreground mb-1",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-sm text-foreground/85 leading-relaxed",
											children: f.a
										})]
									}, f.q))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-foreground/75 mt-6",
									children: [
										"Não é urgente? Veja",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/como-funciona",
											className: "underline text-secondary",
											children: "como funciona o atendimento"
										}),
										" ",
										"e a",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/precos",
											className: "underline text-secondary",
											children: "tabela de preços"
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
		]
	})] });
};
var SplitComponent = AjudaUrgente;
//#endregion
export { SplitComponent as component };
