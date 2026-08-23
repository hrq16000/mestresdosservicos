import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { B as Send, Ct as MessageCircle, Ft as LoaderCircle, Hn as CircleCheck, Nn as Copy, O as Star, V as Search, b as Truck, ot as Phone, un as FlaskConical, zn as CircleX } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as CtaQrCode } from "./CtaQrCode-DKCyxVnu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/acompanhar-os-BrlJcIjY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		key: "recebida",
		label: "Recebida",
		icon: CircleCheck
	},
	{
		key: "em_diagnostico",
		label: "Em diagnóstico",
		icon: FlaskConical
	},
	{
		key: "enviada_parceiro",
		label: "Enviada ao parceiro",
		icon: Send
	},
	{
		key: "concluida",
		label: "Concluída",
		icon: Truck
	}
];
var rankOf = (s) => STEPS.findIndex((x) => x.key === s);
var PROTOCOL_RE = /^OS-\d{8}-[A-Z0-9]{4,8}$/;
var FAQ = [
	{
		q: "Onde encontro o número da minha OS?",
		a: "O protocolo é enviado pelo WhatsApp assim que a ordem de serviço é aberta, no formato OS-AAAAMMDD-XXXXX."
	},
	{
		q: "Por que preciso informar os 4 últimos dígitos do WhatsApp?",
		a: "É a validação que protege seus dados: só quem abriu a OS consegue consultar o andamento."
	},
	{
		q: "Com que frequência o status é atualizado?",
		a: "A cada mudança de etapa. A data e a hora da última atualização aparecem na linha do tempo da consulta."
	},
	{
		q: "Não encontrei minha OS. O que fazer?",
		a: "Confira o formato do protocolo e os 4 dígitos do WhatsApp usados na abertura. Persistindo, fale conosco pelo WhatsApp."
	}
];
var AcompanharOS = () => {
	const [protocol, setProtocol] = (0, import_react.useState)("");
	const [wpp, setWpp] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const [notFound, setNotFound] = (0, import_react.useState)(false);
	const [formatError, setFormatError] = (0, import_react.useState)(null);
	const lookup = async (e) => {
		e.preventDefault();
		const clean = protocol.trim().toUpperCase();
		if (!PROTOCOL_RE.test(clean)) {
			setResult(null);
			setNotFound(false);
			setFormatError("Formato inválido. Use OS-AAAAMMDD-XXXXX, por exemplo OS-20260718-A1B2C.");
			return;
		}
		setFormatError(null);
		setLoading(true);
		setResult(null);
		setNotFound(false);
		try {
			const { data, error } = await supabase.rpc("lookup_service_order_status", {
				_protocol: clean,
				_wpp_last4: wpp.replace(/\D/g, "").slice(-4)
			});
			if (error) throw error;
			const row = Array.isArray(data) ? data[0] : data;
			if (!row) setNotFound(true);
			else setResult(row);
		} catch (err) {
			console.error(err);
			toast.error("Não foi possível consultar. Tente novamente.");
		} finally {
			setLoading(false);
		}
	};
	const rank = result ? rankOf(result.status) : -1;
	const cancelled = result?.status === "cancelada";
	const waLink = result ? `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Quero saber sobre a OS ${result.protocol}.`)}` : "https://wa.me/5541997452053";
	/** Link público da consulta, preservando os UTMs de origem do usuário. */
	const shareLink = (() => {
		if (typeof window === "undefined" || !result) return "";
		const url = new URL("/acompanhar-os", window.location.origin);
		url.searchParams.set("os", result.protocol);
		new URLSearchParams(window.location.search).forEach((v, k) => {
			if (k.toLowerCase().startsWith("utm_")) url.searchParams.set(k, v);
		});
		return url.toString();
	})();
	const reviewResendLink = result ? `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Meu link de avaliação expirou. Podem reenviar para a OS ${result.protocol}? ${shareLink}`)}` : "";
	const copyShareLink = async () => {
		try {
			await navigator.clipboard.writeText(shareLink);
			toast.success("Link da OS copiado.");
		} catch {
			toast.error("Não foi possível copiar. Copie manualmente da barra de endereço.");
		}
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQ.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Acompanhar Ordem de Serviço — Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Consulte o status da sua Ordem de Serviço informando o protocolo e os últimos 4 dígitos do WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,follow"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/acompanhar-os"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "flex-1 py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-3xl font-bold text-primary mb-2",
							children: "Acompanhar Ordem de Serviço"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mb-6 text-sm",
							children: "Informe o número da OS e os últimos 4 dígitos do WhatsApp usado na abertura para ver o status atual."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm mb-6",
							children: [
								"Não tem o protocolo em mãos?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/status-os",
									className: "text-primary underline font-medium",
									children: "Consulte só pelo seu WhatsApp"
								}),
								" ",
								"e veja etapas, prazos e as fotos enviadas."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "p-5 md:p-6 mb-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: lookup,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "ac-protocol",
										children: "Protocolo (ex.: OS-20260718-A1B2C)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "ac-protocol",
										value: protocol,
										onChange: (e) => setProtocol(e.target.value.toUpperCase()),
										placeholder: "OS-YYYYMMDD-XXXXX",
										maxLength: 30,
										required: true
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "ac-wpp",
										children: "Últimos 4 dígitos do WhatsApp"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "ac-wpp",
										value: wpp,
										onChange: (e) => setWpp(e.target.value),
										placeholder: "2053",
										inputMode: "numeric",
										maxLength: 4,
										required: true
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										disabled: loading || protocol.length < 8 || wpp.replace(/\D/g, "").length < 4,
										children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 mr-2" }), "Consultar status"]
									})
								]
							})
						}),
						formatError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-destructive/40 bg-destructive/5 text-sm mb-6",
							role: "alert",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium text-destructive mb-1",
								children: formatError
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "O protocolo é enviado pelo WhatsApp na abertura da ordem de serviço."
							})]
						}),
						notFound && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-2",
								children: [
									"Não encontramos uma OS com esses dados. Confira o formato",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "OS-AAAAMMDD-XXXXX" }),
									" e os últimos 4 dígitos do WhatsApp usados na abertura."
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "whatsapp",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: waLink,
										target: "_blank",
										rel: "noopener",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar no WhatsApp"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "outline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "tel:+5541997452053",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 mr-2" }), " WhatsApp"]
									})
								})]
							})]
						}),
						result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 md:p-6 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground uppercase tracking-wide",
										children: "Protocolo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-bold text-primary",
										children: result.protocol
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `px-3 py-1.5 rounded-full text-xs font-semibold ${cancelled ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`,
										children: result.status_label
									})]
								}),
								cancelled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 mt-0.5 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Esta ordem de serviço foi cancelada. Se acredita que houve um engano, entre em contato pelo WhatsApp." })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "space-y-3",
									children: STEPS.map((step, i) => {
										const done = i <= rank;
										const current = i === rank;
										const Icon = step.icon;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 pt-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-sm font-medium ${done ? "text-foreground" : "text-muted-foreground"}`,
														children: step.label
													}),
													i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground mt-0.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("time", {
															dateTime: result.created_at,
															children: ["Aberta em ", new Date(result.created_at).toLocaleString("pt-BR")]
														})
													}),
													current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground mt-0.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("time", {
															dateTime: result.status_updated_at,
															children: [
																"Última atualização em",
																" ",
																new Date(result.status_updated_at).toLocaleString("pt-BR")
															]
														})
													}),
													!done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground mt-0.5",
														children: "Etapa pendente"
													})
												]
											})]
										}, step.key);
									})
								}),
								result.admin_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-muted/40 p-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1",
										children: "Observação da equipe"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-foreground whitespace-pre-line",
										children: result.admin_notes
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "whatsapp",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: waLink,
												target: "_blank",
												rel: "noopener",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar no WhatsApp"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											onClick: copyShareLink,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4 mr-2" }), " Copiar link da OS"]
										}),
										shareLink && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaQrCode, {
											value: shareLink,
											kind: "acompanhamento",
											surface: "acompanhar-os",
											label: "QR da consulta"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: reviewResendLink,
												target: "_blank",
												rel: "noopener",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 mr-2" }), " Reenviar link de avaliação"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/termos-orcamento-pre-aprovado",
												children: "Ver termos"
											})
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-labelledby": "faq-os",
							className: "mt-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "faq-os",
								className: "font-display text-xl font-bold text-primary mb-3",
								children: "Dúvidas sobre o acompanhamento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "space-y-3",
								children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-semibold text-foreground text-sm mb-1",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-sm text-muted-foreground leading-relaxed",
										children: f.a
									})]
								}, f.q))
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = AcompanharOS;
//#endregion
export { SplitComponent as component };
