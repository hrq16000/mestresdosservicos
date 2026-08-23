import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, Hn as CircleCheck, Nn as Copy, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
import { t as buildB2BWhatsAppLink } from "./whatsappB2B-w_TG_OsH.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DhM-3Urk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chamado-recebido-CDmNDEYZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PATH = "/facilities/chamado-recebido";
var ChamadoRecebido = () => {
	const [sp] = useSearchParams();
	const { toast } = useToast();
	const protocol = sp.get("protocol") || "";
	const segment = sp.get("segment") || "condominio";
	const surface = sp.get("surface") || "facilities_intake_success";
	const organization = sp.get("org") || void 0;
	const city = sp.get("city") || void 0;
	const waUrl = (0, import_react.useMemo)(() => {
		return buildB2BWhatsAppLink({
			segment,
			city,
			organization,
			extra: protocol ? `Protocolo: ${protocol}` : void 0
		});
	}, [
		segment,
		city,
		organization,
		protocol
	]);
	(0, import_react.useEffect)(() => {
		trackB2B({
			event: "b2b_intake_submit",
			segment,
			protocol: protocol || null,
			metadata: {
				surface,
				stage: "confirmation_view"
			}
		});
	}, [
		protocol,
		segment,
		surface
	]);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(protocol);
			toast({
				title: "Protocolo copiado",
				description: protocol
			});
		} catch {
			toast({
				title: "Não foi possível copiar",
				variant: "destructive"
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
		path: PATH,
		title: "Chamado B2B recebido | Mestre dos Serviços",
		description: "Seu chamado B2B foi registrado. Continue o atendimento no WhatsApp B2B com o protocolo único.",
		keywords: "protocolo chamado b2b, facilities curitiba, manutenção predial",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-hero py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-2xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-8 w-8 text-secondary" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3",
							children: "Chamado recebido com sucesso"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/85 text-base md:text-lg",
							children: "Nosso time B2B vai responder no WhatsApp em até 30 minutos no horário comercial."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-12 bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-2xl",
					children: [
						protocol ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-card p-6 mb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wide text-foreground/60 mb-1",
									children: "Protocolo do chamado"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono text-lg md:text-xl font-bold text-primary",
										children: protocol
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: copy,
										className: "gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), "Copiar"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-foreground/60 mt-3 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), "Guarde este número — ele identifica seu chamado em qualquer canal."]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-border bg-card p-6 mb-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/80",
								children: "Recebemos sua solicitação. Continue o atendimento no WhatsApp B2B abaixo."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "whatsapp",
								size: "lg",
								className: "gap-2 cta-shine",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: waUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => {
										trackB2B({
											event: "b2b_whatsapp_click",
											segment,
											protocol: protocol || null,
											metadata: {
												surface: `${surface}_continue`,
												stage: "confirmation_cta"
											}
										});
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Continuar no WhatsApp B2B"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "sm",
								className: "gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: "/facilities",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Voltar para Facilities"]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 rounded-xl border border-border/60 bg-muted/30 p-5 text-sm text-foreground/75",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-foreground mb-2",
								children: "Próximos passos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "list-decimal list-inside space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Você receberá uma confirmação por e-mail com o protocolo." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Nosso time B2B contata via WhatsApp para validar o escopo." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Enviamos proposta com SLA, garantia e NFS-e." })
								]
							})]
						})
					]
				})
			})
		]
	});
};
var SplitComponent = ChamadoRecebido;
//#endregion
export { SplitComponent as component };
