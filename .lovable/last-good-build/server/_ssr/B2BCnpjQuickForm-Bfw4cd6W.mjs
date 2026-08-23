import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, ar as Building2 } from "../_libs/lucide-react.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
import { t as buildB2BWhatsAppLink } from "./whatsappB2B-w_TG_OsH.mjs";
import { a as literalType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/B2BCnpjQuickForm-Bfw4cd6W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Formulário enxuto de orçamento B2B com CNPJ.
* Cria um lead em b2b_leads (sem RLS extra, valida server-side via policies)
* e abre o WhatsApp B2B com contexto já preenchido. Em caso de falha de rede,
* faz fallback navegando para o funil completo /facilities/abrir-chamado.
*/
var onlyDigits = (s) => s.replace(/\D+/g, "");
var Schema = objectType({
	nome: stringType().trim().min(2, "Informe seu nome").max(120),
	organizacao: stringType().trim().min(2, "Informe a empresa/condomínio").max(160),
	cnpj: stringType().trim().transform(onlyDigits).refine((v) => v.length === 14, "CNPJ deve ter 14 dígitos"),
	email: stringType().trim().email("E-mail inválido").max(180),
	telefone: stringType().trim().transform(onlyDigits).refine((v) => v.length >= 10 && v.length <= 13, "Telefone inválido"),
	mensagem: stringType().trim().max(600).optional().or(literalType("")),
	consent: literalType(true, { errorMap: () => ({ message: "É necessário aceitar a LGPD." }) })
});
var B2BCnpjQuickForm = ({ segment = "condominio", surface = "facilities_hub", className = "" }) => {
	const { toast } = useToast();
	const navigate = useNavigate$1();
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const handleSubmit = async (ev) => {
		ev.preventDefault();
		const fd = new FormData(ev.currentTarget);
		const raw = {
			nome: String(fd.get("nome") || ""),
			organizacao: String(fd.get("organizacao") || ""),
			cnpj: String(fd.get("cnpj") || ""),
			email: String(fd.get("email") || ""),
			telefone: String(fd.get("telefone") || ""),
			mensagem: String(fd.get("mensagem") || ""),
			consent: fd.get("consent") === "on"
		};
		const parsed = Schema.safeParse(raw);
		if (!parsed.success) {
			const errs = {};
			for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
			setErrors(errs);
			return;
		}
		setErrors({});
		setLoading(true);
		const data = parsed.data;
		try {
			const { data: resp, error } = await invokeFunction("b2b-intake", { body: {
				nome: data.nome,
				organizacao: data.organizacao,
				cnpj: data.cnpj,
				email: data.email,
				telefone: data.telefone,
				mensagem: data.mensagem || null,
				segmento: segment,
				cidade: "Curitiba",
				origem: surface
			} });
			if (error || !resp?.ok || !resp?.protocol) throw error ?? /* @__PURE__ */ new Error("intake_failed");
			const protocol = resp.protocol;
			const waUrl = resp.waUrl ?? buildB2BWhatsAppLink({
				segment,
				organization: `${data.organizacao} (CNPJ ${data.cnpj})`,
				extra: `Protocolo: ${protocol}.`
			});
			trackB2B({
				event: "b2b_intake_submit",
				segment,
				protocol,
				metadata: {
					surface,
					source: "quick_cnpj_form",
					origin: "b2b-intake"
				}
			});
			toast({
				title: "Solicitação recebida ✅",
				description: `Protocolo ${protocol}. Abrindo WhatsApp B2B…`
			});
			window.open(waUrl, "_blank", "noopener,noreferrer");
			const params = new URLSearchParams({
				protocol,
				segment,
				surface,
				org: data.organizacao
			});
			navigate(`/facilities/chamado-recebido?${params.toString()}`);
		} catch (err) {
			console.warn("b2b-intake fallback", err);
			toast({
				title: "Vamos continuar no funil completo",
				description: "Preencha mais alguns detalhes para abrir seu chamado."
			});
			navigate(`/facilities/abrir-chamado?segment=${segment}&org=${encodeURIComponent(data.organizacao)}&scroll=1`);
		} finally {
			setLoading(false);
		}
	};
	const field = (name, label, props) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: name,
			className: "block text-xs font-semibold text-foreground/80 mb-1",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id: name,
			name,
			...props,
			className: "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/40"
		}),
		errors[name] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-destructive mt-1",
			children: errors[name]
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSubmit,
		className: `rounded-2xl border border-border bg-card p-6 shadow-sm ${className}`,
		"aria-label": "Formulário de orçamento B2B com CNPJ",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
				step: "contato",
				className: "mb-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-9 h-9 rounded-lg bg-secondary/15 text-primary flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display font-bold text-foreground",
					children: "Orçamento B2B com CNPJ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-foreground/65",
					children: "Resposta humana em minutos via WhatsApp"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid sm:grid-cols-2 gap-3",
				children: [
					field("nome", "Nome do responsável", {
						type: "text",
						required: true,
						autoComplete: "name",
						maxLength: 120
					}),
					field("organizacao", "Empresa / Condomínio", {
						type: "text",
						required: true,
						maxLength: 160
					}),
					field("cnpj", "CNPJ", {
						type: "text",
						inputMode: "numeric",
						required: true,
						maxLength: 18,
						placeholder: "00.000.000/0000-00"
					}),
					field("email", "E-mail corporativo", {
						type: "email",
						required: true,
						autoComplete: "email",
						maxLength: 180
					}),
					field("telefone", "WhatsApp / telefone", {
						type: "tel",
						inputMode: "tel",
						required: true,
						autoComplete: "tel",
						maxLength: 20,
						placeholder: "(41) 9 9999-9999"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "mensagem",
						className: "block text-xs font-semibold text-foreground/80 mb-1",
						children: "Mensagem (opcional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "mensagem",
						name: "mensagem",
						type: "text",
						maxLength: 600,
						placeholder: "Ex.: PMOC + plantão 24h para 80 unidades",
						className: "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/40"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 flex items-start gap-2 text-xs text-foreground/75",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					name: "consent",
					className: "mt-0.5",
					required: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Concordo que meus dados sejam usados para retorno comercial, conforme a",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/lgpd",
						className: "underline text-primary",
						children: "LGPD"
					}),
					"."
				] })]
			}),
			errors.consent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-destructive mt-1",
				children: errors.consent
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				disabled: loading,
				className: "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-3 font-semibold text-secondary-foreground hover:bg-secondary/90 transition disabled:opacity-60",
				children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), loading ? "Enviando…" : "Solicitar orçamento via WhatsApp"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-[11px] text-foreground/55 text-center",
				children: "Geramos um protocolo único e abrimos o WhatsApp B2B com o contexto preenchido."
			})
		]
	});
};
//#endregion
export { B2BCnpjQuickForm as t };
