import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { $ as QrCode, Nn as Copy, O as Star, P as ShieldCheck, Yn as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as buildReviewUrl, r as buildReviewRequestVariant } from "./reviewLink-BIPCL-1g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/como-avaliar-bwHEJ_ma.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/como-avaliar";
var passos = [
	{
		t: "Abra o link de avaliação",
		d: "Ele chega pelo WhatsApp assim que a Ordem de Serviço é concluída, ou pelo QR code impresso no comprovante."
	},
	{
		t: "Escolha as estrelas",
		d: "De 1 a 5. A nota é o campo mais importante — escreva o comentário só se quiser."
	},
	{
		t: "Autorize (ou não) a publicação",
		d: "Você marca se aceita que o depoimento apareça no site. Sem autorização, a avaliação fica só para uso interno."
	},
	{
		t: "Envie",
		d: "Pronto. A avaliação passa por moderação e, se autorizada, é publicada em /depoimentos com o número da OS."
	}
];
var faq = [
	{
		q: "Preciso me identificar?",
		a: "Basta o primeiro nome. Publicamos nome e sobrenome abreviado (ex.: 'Marcos S.') e o bairro, nunca telefone ou endereço."
	},
	{
		q: "Posso avaliar sem autorizar a publicação?",
		a: "Sim. A autorização é um campo separado e opcional — a nota continua valendo para nosso controle de qualidade."
	},
	{
		q: "Posso pedir para remover meu depoimento depois?",
		a: "Sim, a qualquer momento. Use a página de exclusão de dados ou fale no WhatsApp com o número da OS."
	},
	{
		q: "Quanto tempo leva para aparecer no site?",
		a: "Normalmente em até 48 horas úteis, após a moderação."
	},
	{
		q: "Perdi o link de avaliação, e agora?",
		a: "Abra /avaliar e informe o número da Ordem de Serviço. Se não lembrar, pedimos no WhatsApp com os 4 últimos dígitos do seu telefone."
	}
];
var ComoAvaliar = () => {
	const [os, setOs] = (0, import_react.useState)("");
	const [servico, setServico] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const link = buildReviewUrl({
		protocol: os || void 0,
		servico: servico || void 0,
		source: "pagina_como_avaliar"
	});
	const copy = async () => {
		await navigator.clipboard.writeText(link);
		setCopied(true);
		toast.success("Link copiado com UTMs preservados.");
		trackClick({
			event: "review_link_copy",
			category: "reviews",
			label: os || "sem_os",
			service: servico,
			surface: "como_avaliar"
		});
		setTimeout(() => setCopied(false), 2e3);
	};
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [{
			"@type": "HowTo",
			name: "Como avaliar o atendimento da Mestre dos Serviços",
			description: "Passo a passo para deixar sua avaliação em estrelas após a Ordem de Serviço.",
			step: passos.map((p, i) => ({
				"@type": "HowToStep",
				position: i + 1,
				name: p.t,
				text: p.d
			}))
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Como avaliar o atendimento | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Passo a passo para deixar sua avaliação em estrelas após a Ordem de Serviço, autorizar a publicação e gerar o link rastreável de avaliação."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: CANONICAL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(jsonLd)
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container py-10 max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl md:text-4xl font-bold",
					children: "Como avaliar o atendimento"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-2",
					children: "Leva menos de 1 minuto. Sua nota ajuda outros clientes de Curitiba e região a escolherem com segurança."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 space-y-4",
					children: passos.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-4 rounded-xl border border-border p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-8 w-8 shrink-0 rounded-full bg-primary/10 text-primary grid place-items-center font-bold text-sm",
							children: i + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: p.t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-1",
							children: p.d
						})] })]
					}, p.t))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10 rounded-xl border border-border p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-semibold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-4 w-4 text-primary" }), " Gerar link rastreável de avaliação"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-1",
							children: "Para a equipe: gera o link com UTMs (origem, serviço e OS) já embutidos."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid sm:grid-cols-2 gap-3 mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "os",
								children: "Número da OS (opcional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "os",
								value: os,
								onChange: (e) => setOs(e.target.value.toUpperCase()),
								placeholder: "MDS-2026-0001"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "servico",
								children: "Serviço (opcional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "servico",
								value: servico,
								onChange: (e) => setServico(e.target.value),
								placeholder: "Conserto de TV"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] break-all mt-3 text-muted-foreground bg-muted rounded-md p-2",
							children: link
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								onClick: copy,
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 mr-1.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4 mr-1.5" }), " Copiar link"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								asChild: true,
								onClick: () => trackClick({
									event: "review_request_whatsapp",
									category: "reviews",
									label: os || "sem_os",
									service: servico,
									surface: "como_avaliar"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `https://wa.me/?text=${encodeURIComponent(buildReviewRequestVariant({
										protocol: os || void 0,
										servico: servico || void 0,
										source: "pagina_como_avaliar"
									}))}`,
									target: "_blank",
									rel: "noopener noreferrer",
									children: "Enviar pedido no WhatsApp"
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold",
						children: "Perguntas frequentes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: faq.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "rounded-lg border border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "font-medium cursor-pointer text-sm",
								children: f.q
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mt-2",
								children: f.a
							})]
						}, f.q))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/avaliar",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 mr-1.5" }), " Avaliar agora"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/depoimentos",
								children: "Ver depoimentos publicados"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/excluir-meus-dados",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 mr-1.5" }), " Excluir meus dados"]
							})
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
var SplitComponent = ComoAvaliar;
//#endregion
export { SplitComponent as component };
