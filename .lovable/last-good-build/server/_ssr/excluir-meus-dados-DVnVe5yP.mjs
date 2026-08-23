import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Fn as Clock, P as ShieldCheck, S as Trash2, vn as FileCheckCorner, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/excluir-meus-dados-XAqwxvNS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/excluir-meus-dados";
var WA_NUMBER = "5541997452053";
var STORAGE_KEY = "mds_delete_requests";
var ESCOPOS = [
	{
		id: "fotos",
		label: "Fotos e vídeos enviados no atendimento",
		ret: "Excluídos em até 5 dias úteis (retenção padrão: 12 meses)."
	},
	{
		id: "depoimento",
		label: "Depoimento/avaliação publicada no site",
		ret: "Despublicado em até 48h úteis; registro de moderação mantido por 5 anos."
	},
	{
		id: "contato",
		label: "Dados de contato (nome, telefone, e-mail)",
		ret: "Anonimizados em até 15 dias, exceto no que a OS exigir por lei."
	},
	{
		id: "os",
		label: "Histórico de Ordens de Serviço",
		ret: "Mantido por 5 anos (CDC/garantia) — anonimizamos o que for possível."
	}
];
var RETENCAO = [
	{
		icon: Clock,
		t: "Prazo de resposta",
		d: "Confirmamos o recebimento na hora (protocolo) e concluímos em até 15 dias, conforme art. 18 da LGPD."
	},
	{
		icon: FileCheckCorner,
		t: "Registro de retenção",
		d: "Toda solicitação gera um protocolo com data, escopo pedido, o que foi excluído e o que foi legalmente retido."
	},
	{
		icon: TriangleAlert,
		t: "Limites legais",
		d: "Notas fiscais, Ordens de Serviço e registros de aceite de termos não podem ser apagados antes do prazo legal (5 anos)."
	}
];
var genProtocol = () => `EXC-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
var ExcluirMeusDados = () => {
	const [nome, setNome] = (0, import_react.useState)("");
	const [telefone, setTelefone] = (0, import_react.useState)("");
	const [os, setOs] = (0, import_react.useState)("");
	const [motivo, setMotivo] = (0, import_react.useState)("");
	const [escopos, setEscopos] = (0, import_react.useState)(["fotos"]);
	const [protocolo, setProtocolo] = (0, import_react.useState)(null);
	const toggle = (id) => setEscopos((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const submit = (e) => {
		e.preventDefault();
		if (nome.trim().length < 3) return toast.error("Informe seu nome completo.");
		if (telefone.replace(/\D/g, "").length < 10) return toast.error("Informe um WhatsApp válido com DDD.");
		if (escopos.length === 0) return toast.error("Selecione ao menos um item para exclusão.");
		const p = genProtocol();
		const registro = {
			protocolo: p,
			nome,
			telefone,
			os,
			escopos,
			motivo,
			solicitado_em: (/* @__PURE__ */ new Date()).toISOString(),
			status: "recebida"
		};
		try {
			const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
			localStorage.setItem(STORAGE_KEY, JSON.stringify([registro, ...prev].slice(0, 20)));
		} catch {}
		setProtocolo(p);
		trackClick({
			event: "lgpd_delete_request",
			category: "privacidade",
			label: p,
			surface: "excluir_dados"
		});
		const texto = [
			"*Solicitação de exclusão de dados (LGPD)*",
			`Protocolo: *${p}*`,
			`Nome: ${nome}`,
			`WhatsApp: ${telefone}`,
			os ? `OS: ${os}` : "OS: não informada",
			"",
			"Itens solicitados:",
			...escopos.map((id) => `• ${ESCOPOS.find((x) => x.id === id)?.label}`),
			motivo ? `\nMotivo: ${motivo}` : "",
			"",
			"Confirmo que sou o titular dos dados acima."
		].filter(Boolean).join("\n");
		window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
	};
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: RETENCAO.map((r) => ({
			"@type": "Question",
			name: r.t,
			acceptedAnswer: {
				"@type": "Answer",
				text: r.d
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Excluir meus dados e anexos (LGPD) | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Solicite a exclusão dos seus dados, fotos e vídeos enviados no atendimento. Você recebe protocolo, registro de retenção e confirmação pelo WhatsApp."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: CANONICAL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "index,follow"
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "font-display text-3xl md:text-4xl font-bold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-7 w-7 text-primary" }), " Excluir meus dados e anexos"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-2",
					children: "Direito garantido pela LGPD (art. 18). Você escolhe o que deve ser apagado, recebe um protocolo na hora e a confirmação do que foi excluído — e do que precisa ficar retido por obrigação legal."
				}),
				protocolo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-xl border border-primary/40 bg-primary/5 p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-semibold text-primary flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-4 w-4" }),
							" Solicitação registrada — protocolo ",
							protocolo
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground mt-2",
						children: [
							"Enviamos sua solicitação pelo WhatsApp. Guarde este protocolo: ele identifica o pedido, o escopo e o registro de retenção. Se a janela do WhatsApp não abriu,",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "underline",
								href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Protocolo de exclusão de dados ${protocolo}`)}`,
								target: "_blank",
								rel: "noopener noreferrer",
								children: "clique aqui"
							}),
							"."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "mt-8 rounded-xl border border-border p-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "nome",
								children: "Nome completo *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "nome",
								value: nome,
								onChange: (e) => setNome(e.target.value),
								required: true,
								maxLength: 120
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tel",
								children: "WhatsApp usado no atendimento *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tel",
								value: telefone,
								onChange: (e) => setTelefone(e.target.value),
								placeholder: "(41) 9 9999-9999",
								required: true,
								maxLength: 20
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "os",
							children: "Número da Ordem de Serviço (se souber)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "os",
							value: os,
							onChange: (e) => setOs(e.target.value.toUpperCase()),
							placeholder: "MDS-2026-0001",
							maxLength: 30
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm font-medium mb-2",
							children: "O que você quer excluir? *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: ESCOPOS.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex gap-3 items-start rounded-lg border border-border p-3 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: escopos.includes(it.id),
									onCheckedChange: () => toggle(it.id),
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium block",
									children: it.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: it.ret
								})] })]
							}, it.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "motivo",
							children: "Motivo (opcional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "motivo",
							value: motivo,
							onChange: (e) => setMotivo(e.target.value),
							maxLength: 500,
							rows: 3
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							className: "w-full sm:w-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 mr-1.5" }), " Solicitar exclusão e confirmar no WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								"A confirmação de titularidade é feita pelo WhatsApp informado no atendimento. Leia também a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-de-privacidade",
									className: "underline",
									children: "Política de Privacidade e LGPD"
								}),
								"."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-10 grid sm:grid-cols-3 gap-4",
					children: RETENCAO.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(r.icon, { className: "h-5 w-5 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-sm mt-2",
								children: r.t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-1",
								children: r.d
							})
						]
					}, r.t))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
var SplitComponent = ExcluirMeusDados;
//#endregion
export { SplitComponent as component };
