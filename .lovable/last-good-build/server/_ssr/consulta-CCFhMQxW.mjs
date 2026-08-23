import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, Fn as Clock, Hn as CircleCheck, P as ShieldCheck, V as Search, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/consulta-eB5LNr5Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/chamado/consulta";
var STATUS_LABEL = {
	novo: {
		l: "Recebido — aguardando análise",
		color: "text-primary border-primary/30 bg-primary/5",
		Icon: Clock
	},
	em_analise: {
		l: "Em análise pelo engenheiro de plantão",
		color: "text-primary border-primary/30 bg-primary/5",
		Icon: Clock
	},
	contatado: {
		l: "Já entramos em contato",
		color: "text-secondary border-secondary/40 bg-secondary/10",
		Icon: MessageCircle
	},
	agendado: {
		l: "Visita / orçamento agendado",
		color: "text-secondary border-secondary/40 bg-secondary/10",
		Icon: CircleCheck
	},
	concluido: {
		l: "Atendimento concluído",
		color: "text-emerald-700 border-emerald-300 bg-emerald-50",
		Icon: CircleCheck
	},
	cancelado: {
		l: "Chamado cancelado",
		color: "text-destructive border-destructive/30 bg-destructive/5",
		Icon: TriangleAlert
	}
};
var ChamadoConsulta = () => {
	const [params] = useSearchParams();
	const [protocol, setProtocol] = (0, import_react.useState)(params.get("protocol") ?? "");
	const [email, setEmail] = (0, import_react.useState)(params.get("email") ?? "");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const [notFound, setNotFound] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (params.get("protocol") && params.get("email")) onLookup();
	}, []);
	const onLookup = async (e) => {
		e?.preventDefault();
		if (!protocol.trim() || !email.trim()) return;
		setLoading(true);
		setNotFound(false);
		setResult(null);
		try {
			const { data, error } = await supabase.rpc("lookup_b2b_lead_status", {
				_protocol: protocol.trim(),
				_email: email.trim()
			});
			if (error) throw error;
			const row = data && data[0];
			if (!row) setNotFound(true);
			else setResult(row);
			trackB2B({
				event: "b2b_status_lookup",
				protocol: protocol.trim().toUpperCase(),
				metadata: { found: !!row }
			});
		} catch (err) {
			console.error("[consulta] lookup failed", err);
			setNotFound(true);
		} finally {
			setLoading(false);
		}
	};
	const fmt = (d) => d ? new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Consultar status do chamado B2B | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Consulte o status do seu chamado B2B com o número de protocolo e e-mail cadastrado. Mestre dos Serviços — Curitiba e RMC."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: `${SITE}${PATH}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,follow"
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "bg-background min-h-[60vh]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-hero py-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-2xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-10 w-10 text-secondary mx-auto mb-2" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-1",
							children: "Consultar status do chamado B2B"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-primary-foreground/80 text-sm md:text-base",
							children: [
								"Informe o ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "protocolo" }),
								" e o ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "e-mail cadastrado" }),
								" na abertura. Dados sigilosos não são exibidos."
							]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: onLookup,
							className: "rounded-xl border border-border bg-card p-5 shadow-card space-y-4",
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "protocol",
									children: "Protocolo *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "protocol",
									value: protocol,
									onChange: (e) => setProtocol(e.target.value.toUpperCase()),
									placeholder: "B2B-XXXXXX-XXX",
									maxLength: 32,
									required: true
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "E-mail cadastrado *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									maxLength: 160,
									required: true
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									variant: "hero",
									size: "lg",
									disabled: loading,
									className: "w-full gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }),
										" ",
										loading ? "Consultando…" : "Consultar status"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-foreground/60 text-center",
									children: [
										"Não tem protocolo?",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/facilities/abrir-chamado",
											className: "underline text-primary",
											children: "Abra um chamado"
										}),
										"."
									]
								})
							]
						}),
						notFound && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive",
							children: [
								"Não encontramos um chamado com este protocolo + e-mail. Verifique os dados ou",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/abrir-chamado",
									className: "underline",
									children: "abra um novo chamado"
								}),
								"."
							]
						}),
						result && (() => {
							const info = STATUS_LABEL[result.status] ?? STATUS_LABEL.novo;
							const StatusIcon = info.Icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 rounded-xl border border-border bg-card p-5 shadow-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "font-display text-lg font-bold",
											children: ["Protocolo ", result.protocol]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-xs px-2 py-1 rounded-full border ${info.color}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusIcon, { className: "inline-block h-3 w-3 mr-1" }), info.l]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
										className: "grid grid-cols-2 gap-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-foreground/60",
												children: "Segmento"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "font-medium",
												children: result.segmento
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-foreground/60",
												children: "Urgência"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "font-medium",
												children: result.urgencia ?? "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-foreground/60",
													children: "SLA estimado"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "font-medium",
													children: result.sla_label ?? "—"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-foreground/60",
												children: "Aberto em"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "font-medium",
												children: fmt(result.created_at)
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-foreground/60",
												children: "Último contato"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "font-medium",
												children: fmt(result.contacted_at)
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "whatsapp",
											size: "lg",
											className: "gap-2 w-full sm:w-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá, sobre o protocolo ${result.protocol} — gostaria de atualização.`)}`,
												target: "_blank",
												rel: "noopener noreferrer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Continuar no WhatsApp B2B"]
											})
										})
									})
								]
							});
						})()
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = ChamadoConsulta;
//#endregion
export { SplitComponent as component };
