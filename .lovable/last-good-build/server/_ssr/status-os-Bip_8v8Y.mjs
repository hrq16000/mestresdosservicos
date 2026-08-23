import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { B as Send, Ct as MessageCircle, Fn as Clock, Ft as LoaderCircle, Hn as CircleCheck, I as Share2, Nn as Copy, P as ShieldCheck, V as Search, Y as RefreshCw, _n as FileDown, b as Truck, ot as Phone, un as FlaskConical, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as CtaQrCode } from "./CtaQrCode-DKCyxVnu.mjs";
import { t as Progress } from "./progress-B-5z8ek5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/status-os-DL5MeToG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Skeleton({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("animate-pulse rounded-md bg-muted", className),
		...props
	});
}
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
var WPP = "5541997452053";
var fmt = (iso) => new Date(iso).toLocaleString("pt-BR");
var maskPhone = (v) => {
	const d = v.replace(/\D/g, "").slice(0, 11);
	if (d.length <= 2) return d;
	if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
	if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
	return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};
var FAQ = [
	{
		q: "Preciso do número da OS para consultar?",
		a: "Não. Nesta página basta o WhatsApp usado na abertura do chamado: mostramos todas as ordens ligadas a esse número."
	},
	{
		q: "As fotos e vídeos que enviei aparecem aqui?",
		a: "Sim. Todo atendimento exige envio de fotos ou vídeos, e os arquivos recebidos ficam visíveis na consulta por links temporários e seguros."
	},
	{
		q: "Com que frequência o status atualiza?",
		a: "A página atualiza sozinha a cada 45 segundos enquanto estiver aberta, além do botão de atualizar manual."
	},
	{
		q: "O prazo estourou. O que fazer?",
		a: "Quando uma etapa passa do SLA o indicador fica vermelho. Fale conosco no WhatsApp informando o protocolo."
	},
	{
		q: "Como meus dados são tratados nesta consulta?",
		a: "A consulta só é feita após o seu aceite. Registramos data, hora, IP e quais informações foram exibidas para auditoria de segurança (LGPD). Os links das fotos são temporários e expiram em algumas horas. Você pode pedir a exclusão dos dados a qualquer momento na página Excluir meus dados."
	}
];
var slaBadge = (o) => {
	if (o.status === "cancelada") return {
		text: "Cancelada",
		cls: "bg-destructive/10 text-destructive"
	};
	if (o.status === "concluida") return {
		text: "Concluída",
		cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
	};
	if (o.sla_state === "late") return {
		text: "Prazo estourado",
		cls: "bg-destructive/10 text-destructive"
	};
	if (o.sla_state === "due_soon") return {
		text: "Perto do prazo",
		cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300"
	};
	return {
		text: "Dentro do prazo",
		cls: "bg-primary/10 text-primary"
	};
};
var StatusOS = () => {
	const [phone, setPhone] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [orders, setOrders] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [slow, setSlow] = (0, import_react.useState)(false);
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [pdfFor, setPdfFor] = (0, import_react.useState)(null);
	const [lastSync, setLastSync] = (0, import_react.useState)(null);
	const lastPhone = (0, import_react.useRef)("");
	const digits = phone.replace(/\D/g, "");
	const valid = digits.length >= 10 && digits.length <= 11;
	const runLookup = (0, import_react.useCallback)(async (raw, silent = false) => {
		if (!silent) {
			setLoading(true);
			setError(null);
		}
		const slowTimer = setTimeout(() => setSlow(true), 4e3);
		try {
			const { data, error: fnError } = await supabase.functions.invoke("os-status-lookup", { body: {
				phone: raw,
				consent: true
			} });
			if (fnError) throw fnError;
			if (data?.error) {
				if (!silent) setError(data.error);
				return;
			}
			setOrders(data?.orders ?? []);
			setLastSync(/* @__PURE__ */ new Date());
			lastPhone.current = raw;
		} catch {
			if (!silent) setError("Não conseguimos consultar agora. Tente novamente ou fale com a gente no WhatsApp.");
		} finally {
			clearTimeout(slowTimer);
			setSlow(false);
			if (!silent) setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!orders || orders.length === 0) return;
		const id = setInterval(() => {
			if (document.visibilityState === "visible" && lastPhone.current) runLookup(lastPhone.current, true);
		}, 45e3);
		return () => clearInterval(id);
	}, [orders, runLookup]);
	const onSubmit = (e) => {
		e.preventDefault();
		if (!valid) {
			setError("Informe o WhatsApp com DDD — exemplo: WhatsApp.");
			return;
		}
		if (!consent) {
			setError("Marque o aceite de privacidade para exibirmos os dados da sua OS.");
			return;
		}
		trackClick({
			event: "os_status_lookup",
			category: "engagement",
			surface: "status_os"
		});
		runLookup(digits);
	};
	const shareUrl = (0, import_react.useMemo)(() => {
		if (typeof window === "undefined") return "";
		const u = new URL("/status-os", window.location.origin);
		new URLSearchParams(window.location.search).forEach((v, k) => {
			if (k.toLowerCase().startsWith("utm_") || k === "gclid") u.searchParams.set(k, v);
		});
		return u.toString();
	}, []);
	const copyLink = async (protocol) => {
		try {
			await navigator.clipboard.writeText(shareUrl);
			trackClick({
				event: "os_status_copy_link",
				category: "engagement",
				surface: "status_os",
				label: protocol
			});
			toast.success("Link da consulta copiado.");
		} catch {
			toast.error("Não foi possível copiar. Copie da barra de endereço.");
		}
	};
	const shareWhats = (protocol) => `https://wa.me/?text=${encodeURIComponent(`Acompanhe a ordem de serviço ${protocol}: ${shareUrl}`)}`;
	const talkWhats = (protocol) => `https://wa.me/${WPP}?text=${encodeURIComponent(`Olá! Quero falar sobre a OS ${protocol}.`)}`;
	const faqLd = {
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Status da Ordem de Serviço pelo WhatsApp | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Consulte o andamento da sua ordem de serviço informando apenas o WhatsApp cadastrado: etapas, prazos, fotos enviadas e descrição do problema."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,follow"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/status-os"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqLd)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "flex-1 py-8 md:py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-3xl font-bold text-primary mb-2",
							children: "Status da Ordem de Serviço"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-sm mb-6",
							children: "Informe apenas o WhatsApp usado na abertura do chamado. Mostramos as etapas, os prazos, a descrição registrada e as fotos que você enviou pelo portal."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "p-5 md:p-6 mb-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "status-phone",
										children: "WhatsApp com DDD"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "status-phone",
										value: phone,
										onChange: (e) => setPhone(maskPhone(e.target.value)),
										placeholder: "WhatsApp",
										inputMode: "tel",
										autoComplete: "tel",
										maxLength: 20,
										required: true
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-border bg-muted/40 p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "flex items-center gap-2 text-xs font-semibold text-foreground mb-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
													className: "h-4 w-4 text-primary",
													"aria-hidden": true
												}), " Privacidade e LGPD"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground leading-relaxed mb-3",
												children: [
													"Esta consulta exibe dados sensíveis do seu atendimento: descrição dos sintomas, observações da equipe e as fotos/vídeos enviados. Os links dos arquivos são temporários e expiram em poucas horas. Registramos data, hora, IP e quais informações foram exibidas apenas para auditoria de segurança. Você pode solicitar o descarte dos dados em",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
														to: "/excluir-meus-dados",
														className: "underline",
														children: "excluir meus dados"
													}),
													"."
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "status-consent",
												className: "flex items-start gap-2 text-xs text-foreground cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													id: "status-consent",
													checked: consent,
													onCheckedChange: (v) => {
														setConsent(v === true);
														if (v === true) setError(null);
													},
													className: "mt-0.5"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sou o titular deste número e autorizo a exibição das informações e anexos da minha ordem de serviço." })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										disabled: loading || !valid || !consent,
										className: "min-h-11",
										children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 mr-2" }), "Consultar meus chamados"]
									}),
									slow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										role: "status",
										children: "A consulta está demorando mais que o normal…"
									})
								]
							})
						}),
						loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 md:p-6 mb-6 space-y-3",
							"aria-hidden": true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-24" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-6 w-48" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-2 w-full" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
									children: [
										0,
										1,
										2,
										3
									].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14 w-full" }, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-16 w-full" })
							]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-destructive/40 bg-destructive/5 text-sm mb-6",
							role: "alert",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium text-destructive mb-2",
								children: error
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "whatsapp",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `https://wa.me/${WPP}`,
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
						orders && orders.length === 0 && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-sm mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-2",
								children: [
									"Não encontramos chamados para esse número. Confira o DDD e o número usado na abertura — ou consulte pelo protocolo em",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										className: "underline",
										to: "/acompanhar-os",
										children: "acompanhar OS"
									}),
									"."
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "whatsapp",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `https://wa.me/${WPP}`,
									target: "_blank",
									rel: "noopener",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar no WhatsApp"]
								})
							})]
						}),
						orders && orders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									orders.length,
									" chamado(s) encontrado(s)",
									lastSync && ` · atualizado às ${lastSync.toLocaleTimeString("pt-BR")}`
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: "ghost",
									onClick: () => runLookup(lastPhone.current),
									disabled: loading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 mr-1.5 ${loading ? "animate-spin" : ""}` }), " Atualizar"]
								})]
							}), orders.map((o) => {
								const badge = slaBadge(o);
								const idx = STEPS.findIndex((s) => s.key === o.status);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-5 md:p-6 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-3 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground uppercase tracking-wide",
													children: "Protocolo"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-display text-lg font-bold text-primary",
													children: o.protocol
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted-foreground",
													children: ["Aberta em ", fmt(o.created_at)]
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-3 py-1.5 rounded-full text-xs font-semibold ${badge.cls}`,
												children: badge.text
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-xs mb-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-foreground",
													children: o.status_label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted-foreground",
													children: [o.progress, "%"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
												value: o.progress,
												className: "h-2"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground",
												children: [
													o.eta && o.status !== "concluida" && o.status !== "cancelada" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
															" Previsão desta etapa: ",
															fmt(o.eta)
														]
													}),
													o.sla_state === "late" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-destructive",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), " Etapa acima do prazo previsto"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Última atualização: ", fmt(o.status_updated_at)] })
												]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
											children: STEPS.map((s, i) => {
												const done = idx >= 0 && i <= idx;
												const Icon = s.icon;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: `rounded-lg border p-2 text-center text-[11px] leading-tight ${done ? "border-primary/40 bg-primary/5 text-foreground" : "border-border text-muted-foreground"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-4 w-4 mx-auto mb-1 ${done ? "text-primary" : ""}` }), s.label]
												}, s.key);
											})
										}),
										o.description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-border bg-muted/40 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1",
												children: "Sintomas informados"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm whitespace-pre-line",
												children: o.description
											})]
										}),
										o.admin_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-border bg-card p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1",
												children: "Observação da equipe"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm whitespace-pre-line",
												children: o.admin_notes
											})]
										}),
										o.media.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2",
											children: [
												"Fotos e vídeos enviados (",
												o.media.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 sm:grid-cols-4 gap-2",
											children: o.media.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: m.url,
												target: "_blank",
												rel: "noopener",
												className: "block rounded-lg overflow-hidden border border-border bg-muted",
												children: m.type?.startsWith("video") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex h-20 items-center justify-center text-xs text-muted-foreground px-1 text-center",
													children: "Vídeo"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: m.url,
													alt: `Anexo enviado na OS ${o.protocol}`,
													width: 160,
													height: 80,
													loading: "lazy",
													decoding: "async",
													className: "h-20 w-full object-cover"
												})
											}, m.url))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													asChild: true,
													variant: "whatsapp",
													className: "min-h-11",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: talkWhats(o.protocol),
														target: "_blank",
														rel: "noopener",
														"data-cta-surface": "status_os",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Falar sobre esta OS"]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "button",
													variant: "outline",
													className: "min-h-11",
													onClick: () => copyLink(o.protocol),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4 mr-2" }), " Copiar link"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "button",
													variant: "outline",
													className: "min-h-11",
													disabled: pdfFor === o.protocol,
													onClick: async () => {
														setPdfFor(o.protocol);
														const idxNow = STEPS.findIndex((s) => s.key === o.status);
														try {
															const { generateOsStatusPdf } = await import("./osStatusPdf-BZbMOOiS.mjs");
															await generateOsStatusPdf({
																protocol: o.protocol,
																statusLabel: o.status_label,
																progress: o.progress,
																createdAt: o.created_at,
																statusUpdatedAt: o.status_updated_at,
																eta: o.eta,
																slaState: o.sla_state,
																description: o.description,
																address: o.address,
																adminNotes: o.admin_notes,
																steps: STEPS.map((s, i) => ({
																	label: s.label,
																	done: idxNow >= 0 && i <= idxNow,
																	current: i === idxNow
																})),
																photos: o.media.filter((m) => !m.type?.startsWith("video")).map((m) => m.url)
															});
															trackClick({
																event: "os_status_pdf",
																category: "engagement",
																surface: "status_os",
																label: o.protocol
															});
														} catch (err) {
															console.error("[status-os] pdf", err);
															toast.error("Não foi possível gerar o PDF agora. Tente novamente em instantes.");
														} finally {
															setPdfFor(null);
														}
													},
													children: [pdfFor === o.protocol ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4 mr-2" }), "Baixar PDF"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													asChild: true,
													variant: "outline",
													className: "min-h-11",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: shareWhats(o.protocol),
														target: "_blank",
														rel: "noopener",
														"data-cta-surface": "status_os_share",
														onClick: () => trackClick({
															event: "os_status_share",
															category: "engagement",
															surface: "status_os",
															label: o.protocol
														}),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4 mr-2" }), " Compartilhar"]
													})
												}),
												shareUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaQrCode, {
													value: shareUrl,
													kind: "acompanhamento",
													surface: "status-os",
													label: "QR da consulta"
												})
											]
										})
									]
								}, o.protocol);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-labelledby": "faq-status-os",
							className: "mt-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "faq-status-os",
								className: "font-display text-xl font-bold text-primary mb-3",
								children: "Dúvidas sobre a consulta"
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
var SplitComponent = StatusOS;
//#endregion
export { SplitComponent as component };
