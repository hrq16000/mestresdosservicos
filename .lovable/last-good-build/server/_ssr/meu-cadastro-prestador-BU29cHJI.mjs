import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Fn as Clock, Ft as LoaderCircle, Hn as CircleCheck, P as ShieldCheck, V as Search, W as Save, en as Handshake, zn as CircleX } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/meu-cadastro-prestador-BU29cHJI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var formatPhoneBR = (raw) => {
	const d = raw.replace(/\D/g, "").slice(0, 11);
	if (d.length <= 2) return d.length ? `(${d}` : "";
	if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
	if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
	return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};
var STATUS_LABEL = {
	pending: {
		label: "Em análise",
		icon: Clock,
		cls: "text-amber-700 bg-amber-500/10 border-amber-500/40"
	},
	approved: {
		label: "Aprovado",
		icon: CircleCheck,
		cls: "text-green-700 bg-green-500/10 border-green-500/40"
	},
	rejected: {
		label: "Recusado",
		icon: CircleX,
		cls: "text-red-700 bg-red-500/10 border-red-500/40"
	}
};
var MeuCadastroPrestador = () => {
	const [phone, setPhone] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [reg, setReg] = (0, import_react.useState)(null);
	const [notFound, setNotFound] = (0, import_react.useState)(false);
	const [cidade, setCidade] = (0, import_react.useState)("");
	const [uf, setUf] = (0, import_react.useState)("");
	const [observacoes, setObservacoes] = (0, import_react.useState)("");
	const [confirmed, setConfirmed] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const lookup = async () => {
		const digits = phone.replace(/\D/g, "");
		if (digits.length < 10) return toast.error("Informe seu WhatsApp com DDD.");
		setLoading(true);
		setNotFound(false);
		setReg(null);
		try {
			const { data, error } = await supabase.functions.invoke("partner-self-service", { body: {
				action: "lookup",
				phone: digits
			} });
			if (error) throw error;
			if (!data?.found) setNotFound(true);
			else {
				const r = data.registration;
				setReg(r);
				setCidade(r.cidade);
				setUf(r.uf);
				setObservacoes(r.observacoes || "");
				setConfirmed(!!r.confirmed_location);
			}
		} catch (e) {
			toast.error(e?.message || "Erro ao consultar cadastro.");
		} finally {
			setLoading(false);
		}
	};
	const save = async () => {
		if (!reg) return;
		if (cidade.trim().length < 2 || !/^[A-Z]{2}$/.test(uf)) return toast.error("Confirme cidade e UF (2 letras).");
		const digits = reg.telefone.replace(/\D/g, "");
		const last4 = digits.slice(-4);
		setSaving(true);
		try {
			const { data, error } = await supabase.functions.invoke("partner-self-service", { body: {
				action: "update",
				phone: digits,
				last4,
				cidade: cidade.trim(),
				uf: uf.trim().toUpperCase(),
				observacoes,
				confirmed_location: confirmed
			} });
			if (error) throw error;
			if (data?.registration) {
				setReg(data.registration);
				toast.success("Dados atualizados.");
			}
		} catch (e) {
			toast.error(e?.message || "Não foi possível salvar.");
		} finally {
			setSaving(false);
		}
	};
	const StatusBox = () => {
		if (!reg) return null;
		const s = STATUS_LABEL[reg.status] || STATUS_LABEL.pending;
		const Icon = s.icon;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `rounded-xl border p-3 flex items-center gap-2 text-sm ${s.cls}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-semibold",
				children: ["Status da candidatura: ", s.label]
			})]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Meu cadastro de prestador | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: "https://www.mestredosservicos.com.br/meu-cadastro-prestador"
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container py-10 md:py-16 max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "h-4 w-4" }), " Área do parceiro"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl md:text-4xl font-bold text-foreground mb-2",
						children: "Meu cadastro de prestador"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm md:text-base",
						children: "Consulte o status da sua candidatura e atualize seus dados de cidade, UF e observações."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card p-5 md:p-6 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "telefone-lookup",
							children: "WhatsApp cadastrado"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "telefone-lookup",
								type: "tel",
								value: phone,
								onChange: (e) => setPhone(formatPhoneBR(e.target.value)),
								placeholder: "(41) 9 9999-9999",
								maxLength: 20
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: lookup,
								disabled: loading,
								className: "gap-2 shrink-0",
								children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), "Consultar"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-1",
							children: "Use o mesmo número informado no cadastro inicial."
						})
					] }),
					notFound && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-900",
						children: [
							"Não encontramos um cadastro com esse WhatsApp. Você pode",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/cadastro-prestador",
								className: "underline font-semibold",
								children: "fazer o cadastro agora"
							}),
							"."
						]
					}),
					reg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 pt-2 border-t border-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBox, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-xs",
										children: "Nome"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: reg.nome
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-xs",
										children: "Especialidade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: reg.especialidade
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-xs",
										children: "Experiência"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: reg.experiencia || "—"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-xs",
										children: "Cadastro em"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: new Date(reg.created_at).toLocaleDateString("pt-BR")
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "cidade-edit",
										children: "Cidade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "cidade-edit",
										value: cidade,
										onChange: (e) => setCidade(e.target.value),
										maxLength: 120
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "uf-edit",
									children: "UF"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "uf-edit",
									value: uf,
									onChange: (e) => setUf(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2)),
									maxLength: 2
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "obs-edit",
								children: "Observações"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "obs-edit",
								value: observacoes,
								onChange: (e) => setObservacoes(e.target.value.slice(0, 1e3)),
								rows: 3,
								placeholder: "Bairros que atende, ferramentas próprias, veículo…"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								className: "flex items-center gap-2 cursor-pointer text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: confirmed,
									onCheckedChange: (v) => setConfirmed(v === true)
								}), "Confirmo que cidade e UF acima estão corretas."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Para confirmar a alteração, validamos os 4 últimos dígitos do seu WhatsApp. Para mudanças de nome, telefone ou especialidade, fale com o suporte." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: save,
								disabled: saving,
								className: "gap-2 w-full sm:w-auto",
								children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), "Salvar alterações"]
							})
						]
					})
				]
			})]
		})]
	});
};
var SplitComponent = MeuCadastroPrestador;
//#endregion
export { SplitComponent as component };
